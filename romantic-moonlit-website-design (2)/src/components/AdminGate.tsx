import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  AdminAuthError,
  assessPassword,
  createAdminSession,
  getLockoutSeconds,
  isAdminConfigured,
  loginAdmin,
  resetAdminWithRecovery,
  setupAdminPassword,
} from '../utils/adminAuth';

interface AdminGateProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

type GateMode = 'setup' | 'login' | 'recover' | 'recovery-save';

export function AdminGate({ isOpen, onClose, onAuthenticated }: AdminGateProps) {
  const [mode, setMode] = useState<GateMode>('login');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [recoveryInput, setRecoveryInput] = useState('');
  const [recoveryKey, setRecoveryKey] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [savedRecovery, setSavedRecovery] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [lockSeconds, setLockSeconds] = useState(0);

  const strength = assessPassword(password);
  const needsConfirmation = mode === 'setup' || mode === 'recover';

  useEffect(() => {
    if (!isOpen) return;
    setMode(isAdminConfigured() ? 'login' : 'setup');
    setPassword('');
    setConfirmPassword('');
    setRecoveryInput('');
    setRecoveryKey('');
    setError('');
    setShowPassword(false);
    setSavedRecovery(false);
    setCopied(false);
    setLockSeconds(getLockoutSeconds());
  }, [isOpen]);

  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setLockSeconds((seconds) => Math.max(0, seconds - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockSeconds > 0]); // eslint-disable-line react-hooks/exhaustive-deps

  const switchMode = (nextMode: GateMode) => {
    setMode(nextMode);
    setPassword('');
    setConfirmPassword('');
    setRecoveryInput('');
    setError('');
    setLockSeconds(getLockoutSeconds());
  };

  const handleAuthError = (authError: unknown) => {
    if (authError instanceof AdminAuthError) {
      setError(authError.message);
      if (authError.retryAfterSeconds) setLockSeconds(authError.retryAfterSeconds);
    } else {
      setError('Secure authentication could not be completed. Please try again.');
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (needsConfirmation && password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }
    if (needsConfirmation && !strength.valid) {
      setError('Use at least 10 characters with uppercase, lowercase, and a number.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'setup') {
        const key = await setupAdminPassword(password);
        setRecoveryKey(key);
        setPassword('');
        setConfirmPassword('');
        setMode('recovery-save');
      } else if (mode === 'login') {
        await loginAdmin(password);
        setPassword('');
        onAuthenticated();
      } else if (mode === 'recover') {
        if (!recoveryInput.trim()) {
          throw new AdminAuthError('Enter your saved recovery key.');
        }
        await resetAdminWithRecovery(recoveryInput, password);
        setPassword('');
        setConfirmPassword('');
        setRecoveryInput('');
        onAuthenticated();
      }
    } catch (authError) {
      handleAuthError(authError);
    } finally {
      setBusy(false);
    }
  };

  const copyRecoveryKey = async () => {
    try {
      await navigator.clipboard.writeText(recoveryKey);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setError('Clipboard access is unavailable. Please use Download Key instead.');
    }
  };

  const downloadRecoveryKey = () => {
    const content = [
      'MOON — KAI’S STUDIO RECOVERY KEY',
      '',
      recoveryKey,
      '',
      'Keep this key private and offline. It can reset your admin password.',
      'Anyone with this key can access the admin panel on this browser profile.',
    ].join('\n');
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'moon-studio-recovery-key.txt';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const finishSetup = () => {
    if (!savedRecovery) return;
    createAdminSession();
    setRecoveryKey('');
    onAuthenticated();
  };

  const title =
    mode === 'setup'
      ? 'Protect Kai’s Studio'
      : mode === 'recover'
        ? 'Recover Admin Access'
        : mode === 'recovery-save'
          ? 'Save Your Recovery Key'
          : 'Welcome Back, Kai';

  const subtitle =
    mode === 'setup'
      ? 'Create a private password before adding memories, messages, or recordings.'
      : mode === 'recover'
        ? 'Use your saved recovery key to choose a new admin password.'
        : mode === 'recovery-save'
          ? 'This key is shown only once. Store it somewhere private and offline.'
          : 'Enter your password to unlock the private content studio.';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-midnight-950/92 backdrop-blur-xl"
          onClick={busy ? undefined : onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-gate-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-[30px] glass-midnight border border-champagne-300/35 shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
          >
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-52 rounded-full bg-champagne-300/12 blur-[70px] pointer-events-none" />

            <button
              onClick={onClose}
              disabled={busy}
              className="absolute top-5 right-5 z-10 p-2 rounded-full border border-ivory-50/15 text-ivory-200 hover:text-ivory-50 hover:bg-ivory-50/10 cursor-pointer disabled:opacity-40"
              aria-label="Close admin login"
            >
              <X size={18} />
            </button>

            <div className="relative px-6 sm:px-9 pt-9 pb-8">
              <div className="w-16 h-16 rounded-full border border-champagne-300/45 bg-champagne-300/10 flex items-center justify-center mb-6 shadow-[0_0_32px_rgba(217,192,140,0.18)]">
                {mode === 'recovery-save' ? (
                  <KeyRound size={27} className="text-champagne-200" />
                ) : mode === 'setup' ? (
                  <ShieldCheck size={28} className="text-champagne-200" />
                ) : (
                  <LockKeyhole size={27} className="text-champagne-200" />
                )}
              </div>

              <p className="text-[10px] tracking-[0.28em] uppercase text-champagne-200/80 mb-2">
                Private Admin Access
              </p>
              <h2 id="admin-gate-title" className="font-serif text-3xl sm:text-4xl text-ivory-50 font-light mb-2">
                {title}
              </h2>
              <p className="text-sm text-ivory-200/65 font-light leading-relaxed mb-7">
                {subtitle}
              </p>

              {mode === 'recovery-save' ? (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-champagne-300/40 bg-midnight-950/75 p-5 text-center">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-champagne-200/70 mb-3">
                      Your one-time key
                    </p>
                    <p className="font-mono text-sm sm:text-base text-ivory-50 tracking-[0.12em] break-all leading-relaxed select-all">
                      {recoveryKey}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={copyRecoveryKey}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-champagne-300/30 text-xs text-champagne-100 hover:bg-champagne-300/10 cursor-pointer"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? 'Copied' : 'Copy Key'}
                    </button>
                    <button
                      onClick={downloadRecoveryKey}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-champagne-300/30 text-xs text-champagne-100 hover:bg-champagne-300/10 cursor-pointer"
                    >
                      <Download size={14} /> Download Key
                    </button>
                  </div>

                  <label className="flex items-start gap-3 p-4 rounded-2xl bg-blush-300/[0.07] border border-blush-300/25 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={savedRecovery}
                      onChange={(event) => setSavedRecovery(event.target.checked)}
                      className="mt-0.5 accent-[#D9C08C]"
                    />
                    <span className="text-xs text-ivory-200/80 leading-relaxed">
                      I have saved this recovery key safely. I understand it is required if I forget my password.
                    </span>
                  </label>

                  {error && (
                    <p className="text-xs text-blush-200 flex items-start gap-2">
                      <AlertCircle size={14} className="shrink-0 mt-0.5" /> {error}
                    </p>
                  )}

                  <button
                    onClick={finishSetup}
                    disabled={!savedRecovery}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-champagne-200 via-ivory-100 to-blush-200 text-midnight-950 text-xs font-semibold tracking-[0.18em] uppercase cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Open Secure Studio <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {mode === 'recover' && (
                    <label className="block">
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-ivory-200/65 mb-2">
                        Recovery Key
                      </span>
                      <input
                        type="text"
                        value={recoveryInput}
                        onChange={(event) => setRecoveryInput(event.target.value)}
                        placeholder="XXXX-XXXX-XXXX-XXXX-XXXX"
                        autoComplete="off"
                        spellCheck={false}
                        className="w-full px-4 py-3.5 rounded-xl bg-midnight-950/75 border border-champagne-300/25 text-ivory-50 placeholder-ivory-200/30 text-sm font-mono focus:outline-none focus:border-champagne-200"
                      />
                    </label>
                  )}

                  <label className="block">
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-ivory-200/65 mb-2">
                      {mode === 'recover' ? 'New Password' : mode === 'setup' ? 'Create Password' : 'Admin Password'}
                    </span>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder={mode === 'login' ? 'Enter your password' : 'At least 10 characters'}
                        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                        autoFocus
                        className="w-full px-4 py-3.5 pr-12 rounded-xl bg-midnight-950/75 border border-champagne-300/25 text-ivory-50 placeholder-ivory-200/30 text-sm focus:outline-none focus:border-champagne-200"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-ivory-200/55 hover:text-ivory-50 cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </label>

                  {needsConfirmation && (
                    <>
                      <div>
                        <div className="flex gap-1.5 mb-2">
                          {[0, 1, 2, 3].map((bar) => (
                            <span
                              key={bar}
                              className={`h-1 flex-1 rounded-full transition-colors ${
                                password && bar <= strength.score
                                  ? strength.score >= 3
                                    ? 'bg-emerald-300'
                                    : strength.score >= 2
                                      ? 'bg-champagne-200'
                                      : 'bg-blush-300'
                                  : 'bg-ivory-50/10'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-ivory-200/50">
                          <span className={strength.checks.length ? 'text-emerald-300/90' : ''}>10+ characters</span>
                          <span className={strength.checks.upper ? 'text-emerald-300/90' : ''}>Uppercase</span>
                          <span className={strength.checks.lower ? 'text-emerald-300/90' : ''}>Lowercase</span>
                          <span className={strength.checks.number ? 'text-emerald-300/90' : ''}>Number</span>
                        </div>
                      </div>

                      <label className="block">
                        <span className="block text-[11px] uppercase tracking-[0.18em] text-ivory-200/65 mb-2">
                          Confirm Password
                        </span>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(event) => setConfirmPassword(event.target.value)}
                          placeholder="Repeat your password"
                          autoComplete="new-password"
                          className="w-full px-4 py-3.5 rounded-xl bg-midnight-950/75 border border-champagne-300/25 text-ivory-50 placeholder-ivory-200/30 text-sm focus:outline-none focus:border-champagne-200"
                        />
                      </label>
                    </>
                  )}

                  {lockSeconds > 0 && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-blush-300/10 border border-blush-300/30 text-xs text-blush-100">
                      <LockKeyhole size={15} />
                      <span>
                        Temporarily locked. Try again in {Math.floor(lockSeconds / 60)}:{String(lockSeconds % 60).padStart(2, '0')}.
                      </span>
                    </div>
                  )}

                  {error && (
                    <div className="flex items-start gap-2 text-xs text-blush-200 leading-relaxed">
                      <AlertCircle size={15} className="shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy || lockSeconds > 0 || !password}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-champagne-200 via-ivory-100 to-blush-200 text-midnight-950 text-xs font-semibold tracking-[0.18em] uppercase cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    {busy ? (
                      <LoaderCircle size={16} className="animate-spin" />
                    ) : mode === 'recover' ? (
                      <KeyRound size={15} />
                    ) : (
                      <LockKeyhole size={15} />
                    )}
                    {busy
                      ? 'Verifying securely…'
                      : mode === 'setup'
                        ? 'Create Secure Password'
                        : mode === 'recover'
                          ? 'Reset & Unlock Studio'
                          : 'Unlock Kai’s Studio'}
                  </button>

                  {mode !== 'setup' && (
                    <button
                      type="button"
                      onClick={() => switchMode(mode === 'recover' ? 'login' : 'recover')}
                      className="w-full text-center text-xs text-champagne-200/75 hover:text-champagne-100 cursor-pointer pt-1"
                    >
                      {mode === 'recover' ? 'Back to password login' : 'Forgot password? Use recovery key'}
                    </button>
                  )}
                </form>
              )}

              <div className="mt-7 pt-5 border-t border-champagne-300/12 flex items-start gap-2.5 text-[10px] leading-relaxed text-ivory-200/45">
                <ShieldCheck size={14} className="shrink-0 mt-0.5 text-champagne-300/60" />
                <p>
                  PBKDF2-SHA-256 salted hashing · 30-minute inactivity auto-lock · This static-site gate protects the admin interface; server-side authorization is required to secure hosted data itself.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
