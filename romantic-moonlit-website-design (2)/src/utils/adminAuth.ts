// Local admin protection for this static, database-free website.
// Passwords and recovery keys are never stored in plaintext. Web Crypto PBKDF2
// derives salted hashes; sessions live only in sessionStorage for this browser tab.
// This protects the admin UI, but is not a substitute for server-side authorization.

const AUTH_KEY = 'moon-admin-auth-v1';
const SESSION_KEY = 'moon-admin-session-v1';
const LOCKOUT_KEY = 'moon-admin-lockout-v1';
export const ADMIN_IDLE_MINUTES = 30;
export const ADMIN_ABSOLUTE_HOURS = 8;
const PBKDF2_ITERATIONS = 310000;
const MAX_ATTEMPTS = 5;

interface AdminAuthRecord {
  version: 1;
  passwordSalt: string;
  passwordHash: string;
  recoverySalt: string;
  recoveryHash: string;
  iterations: number;
  createdAt: string;
  updatedAt: string;
}

interface AdminSession {
  id: string;
  createdAt: number;
  lastActiveAt: number;
  idleExpiresAt: number;
  absoluteExpiresAt: number;
}

interface LockoutRecord {
  failedAttempts: number;
  lockedUntil: number;
}

export interface PasswordStrength {
  score: number;
  label: string;
  valid: boolean;
  checks: {
    length: boolean;
    upper: boolean;
    lower: boolean;
    number: boolean;
  };
}

export class AdminAuthError extends Error {
  retryAfterSeconds?: number;
  remainingAttempts?: number;

  constructor(message: string, retryAfterSeconds?: number, remainingAttempts?: number) {
    super(message);
    this.name = 'AdminAuthError';
    this.retryAfterSeconds = retryAfterSeconds;
    this.remainingAttempts = remainingAttempts;
  }
}

function requireCrypto(): Crypto {
  if (!window.crypto?.subtle) {
    throw new AdminAuthError(
      'Secure login requires HTTPS or localhost. Please open this site in a secure browser context.'
    );
  }
  return window.crypto;
}

function randomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  requireCrypto().getRandomValues(bytes);
  return bytes;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return window.btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  const binary = window.atob(value);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function deriveHash(secret: string, saltBase64: string, iterations: number): Promise<string> {
  const crypto = requireCrypto();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: base64ToBytes(saltBase64) as BufferSource,
      iterations,
    },
    keyMaterial,
    256
  );
  return bytesToBase64(new Uint8Array(bits));
}

function safeEqual(a: string, b: string): boolean {
  try {
    const aBytes = base64ToBytes(a);
    const bBytes = base64ToBytes(b);
    if (aBytes.length !== bBytes.length) return false;
    let difference = 0;
    for (let i = 0; i < aBytes.length; i += 1) {
      difference |= aBytes[i] ^ bBytes[i];
    }
    return difference === 0;
  } catch {
    return false;
  }
}

function readAuthRecord(): AdminAuthRecord | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminAuthRecord;
    if (
      parsed.version !== 1 ||
      !parsed.passwordHash ||
      !parsed.passwordSalt ||
      !parsed.recoveryHash ||
      !parsed.recoverySalt
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeAuthRecord(record: AdminAuthRecord) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(record));
}

function readLockout(): LockoutRecord {
  try {
    const parsed = JSON.parse(localStorage.getItem(LOCKOUT_KEY) || '{}') as Partial<LockoutRecord>;
    return {
      failedAttempts: Number(parsed.failedAttempts) || 0,
      lockedUntil: Number(parsed.lockedUntil) || 0,
    };
  } catch {
    return { failedAttempts: 0, lockedUntil: 0 };
  }
}

function assertNotLocked() {
  const lockout = readLockout();
  const remainingMs = lockout.lockedUntil - Date.now();
  if (remainingMs > 0) {
    throw new AdminAuthError(
      'Too many incorrect attempts. Please wait before trying again.',
      Math.ceil(remainingMs / 1000)
    );
  }
}

function registerFailedAttempt() {
  const current = readLockout();
  const failedAttempts = current.failedAttempts + 1;
  const remainingAttempts = Math.max(0, MAX_ATTEMPTS - failedAttempts);
  let lockedUntil = 0;

  if (failedAttempts >= MAX_ATTEMPTS) {
    const lockLevel = Math.floor((failedAttempts - MAX_ATTEMPTS) / MAX_ATTEMPTS);
    const lockMs = Math.min(15 * 60 * 1000, 60 * 1000 * 2 ** lockLevel);
    lockedUntil = Date.now() + lockMs;
  }

  localStorage.setItem(LOCKOUT_KEY, JSON.stringify({ failedAttempts, lockedUntil }));
  throw new AdminAuthError(
    lockedUntil
      ? 'Too many incorrect attempts. Login is temporarily locked.'
      : `Incorrect password. ${remainingAttempts} attempt${remainingAttempts === 1 ? '' : 's'} remaining.`,
    lockedUntil ? Math.ceil((lockedUntil - Date.now()) / 1000) : undefined,
    remainingAttempts
  );
}

function clearLockout() {
  localStorage.removeItem(LOCKOUT_KEY);
}

export function getLockoutSeconds(): number {
  return Math.max(0, Math.ceil((readLockout().lockedUntil - Date.now()) / 1000));
}

export function isAdminConfigured(): boolean {
  return readAuthRecord() !== null;
}

export function assessPassword(password: string): PasswordStrength {
  const checks = {
    length: password.length >= 10,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /\d/.test(password),
  };
  const passed = Object.values(checks).filter(Boolean).length;
  const bonus = password.length >= 14 && !/(.)\1{3,}/.test(password) ? 1 : 0;
  const score = Math.min(4, passed + bonus - 1);
  const labels = ['Very weak', 'Weak', 'Fair', 'Strong', 'Excellent'];
  return {
    score: Math.max(0, score),
    label: password ? labels[Math.max(0, score)] : '',
    valid: Object.values(checks).every(Boolean),
    checks,
  };
}

function assertStrongPassword(password: string) {
  if (!assessPassword(password).valid) {
    throw new AdminAuthError(
      'Use at least 10 characters with uppercase, lowercase, and a number.'
    );
  }
}

export function generateRecoveryKey(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = randomBytes(20);
  const raw = Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('');
  return raw.match(/.{1,4}/g)?.join('-') || raw;
}

export async function setupAdminPassword(password: string): Promise<string> {
  if (isAdminConfigured()) {
    throw new AdminAuthError('Admin protection is already configured. Please sign in instead.');
  }
  assertStrongPassword(password);
  const recoveryKey = generateRecoveryKey();
  const now = new Date().toISOString();
  const passwordSalt = bytesToBase64(randomBytes(16));
  const recoverySalt = bytesToBase64(randomBytes(16));
  const [passwordHash, recoveryHash] = await Promise.all([
    deriveHash(password, passwordSalt, PBKDF2_ITERATIONS),
    deriveHash(normalizeRecoveryKey(recoveryKey), recoverySalt, PBKDF2_ITERATIONS),
  ]);

  writeAuthRecord({
    version: 1,
    passwordSalt,
    passwordHash,
    recoverySalt,
    recoveryHash,
    iterations: PBKDF2_ITERATIONS,
    createdAt: now,
    updatedAt: now,
  });
  clearLockout();
  return recoveryKey;
}

export function createAdminSession() {
  const now = Date.now();
  const session: AdminSession = {
    id: bytesToBase64(randomBytes(24)),
    createdAt: now,
    lastActiveAt: now,
    idleExpiresAt: now + ADMIN_IDLE_MINUTES * 60 * 1000,
    absoluteExpiresAt: now + ADMIN_ABSOLUTE_HOURS * 60 * 60 * 1000,
  };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export async function loginAdmin(password: string): Promise<void> {
  assertNotLocked();
  const record = readAuthRecord();
  if (!record) throw new AdminAuthError('Please create an admin password first.');
  if (!password) throw new AdminAuthError('Enter your admin password.');

  const candidate = await deriveHash(password, record.passwordSalt, record.iterations);
  if (!safeEqual(candidate, record.passwordHash)) registerFailedAttempt();

  clearLockout();
  createAdminSession();
}

function readSession(): AdminSession | null {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(SESSION_KEY) || '{}') as Partial<AdminSession>;
    if (!parsed.id || !parsed.idleExpiresAt || !parsed.absoluteExpiresAt) return null;
    return parsed as AdminSession;
  } catch {
    return null;
  }
}

export function hasValidAdminSession(): boolean {
  const session = readSession();
  const now = Date.now();
  if (!session || session.idleExpiresAt <= now || session.absoluteExpiresAt <= now) {
    sessionStorage.removeItem(SESSION_KEY);
    return false;
  }
  return true;
}

export function touchAdminSession(): boolean {
  if (!hasValidAdminSession()) return false;
  const session = readSession();
  if (!session) return false;
  const now = Date.now();
  session.lastActiveAt = now;
  session.idleExpiresAt = Math.min(
    now + ADMIN_IDLE_MINUTES * 60 * 1000,
    session.absoluteExpiresAt
  );
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return true;
}

export function getAdminSessionExpiry(): number | null {
  return hasValidAdminSession() ? readSession()?.idleExpiresAt ?? null : null;
}

export function logoutAdmin() {
  sessionStorage.removeItem(SESSION_KEY);
}

export async function changeAdminPassword(currentPassword: string, newPassword: string): Promise<void> {
  if (!hasValidAdminSession()) throw new AdminAuthError('Your session expired. Please sign in again.');
  const record = readAuthRecord();
  if (!record) throw new AdminAuthError('Admin protection is not configured.');
  assertStrongPassword(newPassword);

  const currentHash = await deriveHash(currentPassword, record.passwordSalt, record.iterations);
  if (!safeEqual(currentHash, record.passwordHash)) {
    throw new AdminAuthError('Your current password is incorrect.');
  }
  if (currentPassword === newPassword) {
    throw new AdminAuthError('Choose a new password different from the current one.');
  }

  const passwordSalt = bytesToBase64(randomBytes(16));
  const passwordHash = await deriveHash(newPassword, passwordSalt, PBKDF2_ITERATIONS);
  writeAuthRecord({ ...record, passwordSalt, passwordHash, updatedAt: new Date().toISOString() });
  touchAdminSession();
}

export function normalizeRecoveryKey(value: string): string {
  return value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
}

export async function resetAdminWithRecovery(recoveryKey: string, newPassword: string): Promise<void> {
  assertNotLocked();
  const record = readAuthRecord();
  if (!record) throw new AdminAuthError('Admin protection is not configured.');
  assertStrongPassword(newPassword);

  const candidate = await deriveHash(
    normalizeRecoveryKey(recoveryKey),
    record.recoverySalt,
    record.iterations
  );
  if (!safeEqual(candidate, record.recoveryHash)) registerFailedAttempt();

  const passwordSalt = bytesToBase64(randomBytes(16));
  const passwordHash = await deriveHash(newPassword, passwordSalt, PBKDF2_ITERATIONS);
  writeAuthRecord({ ...record, passwordSalt, passwordHash, updatedAt: new Date().toISOString() });
  clearLockout();
  createAdminSession();
}
