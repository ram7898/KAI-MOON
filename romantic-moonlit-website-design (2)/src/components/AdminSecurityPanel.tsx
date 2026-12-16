import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  ShieldCheck,
  TimerReset,
} from 'lucide-react';
import {
  ADMIN_ABSOLUTE_HOURS,
  ADMIN_IDLE_MINUTES,
  AdminAuthError,
  assessPassword,
  changeAdminPassword,
  getAdminSessionExpiry,
} from '../utils/adminAuth';

interface AdminSecurityPanelProps {
  onLockAdmin: () => void;
  onNotify: (message: string) => void;
}

export function AdminSecurityPanel({ onLockAdmin, onNotify }: AdminSecurityPanelProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const strength = assessPassword(newPassword);
  const sessionExpiry = getAdminSessionExpiry();

  const handleChangePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    if (!currentPassword) {
      setError('Enter your current password.');
      return;
    }
    if (!strength.valid) {
      setError('Use at least 10 characters with uppercase, lowercase, and a number.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('The new passwords do not match.');
      return;
    }

    setBusy(true);
    try {
      await changeAdminPassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onNotify('Admin password updated securely!');
    } catch (authError) {
      setError(
        authError instanceof AdminAuthError
          ? authError.message
          : 'The password could not be updated. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-4">
          <ShieldCheck size={19} className="text-emerald-300 mb-3" />
          <p className="text-sm text-ivory-50 mb-1">Salted Hashing</p>
          <p className="text-xs text-ivory-200/55 leading-relaxed">
            PBKDF2-SHA-256, 310,000 iterations. No plaintext password storage.
          </p>
        </div>
        <div className="rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-4">
          <TimerReset size={19} className="text-champagne-200 mb-3" />
          <p className="text-sm text-ivory-50 mb-1">Automatic Session Lock</p>
          <p className="text-xs text-ivory-200/55 leading-relaxed">
            Locks after {ADMIN_IDLE_MINUTES} minutes inactive or {ADMIN_ABSOLUTE_HOURS} hours maximum.
          </p>
        </div>
        <div className="rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-4">
          <KeyRound size={19} className="text-blush-200 mb-3" />
          <p className="text-sm text-ivory-50 mb-1">Recovery Protection</p>
          <p className="text-xs text-ivory-200/55 leading-relaxed">
            Your recovery key remains valid after a normal password change.
          </p>
        </div>
      </div>

      {sessionExpiry && (
        <p className="text-xs text-ivory-200/55">
          Current idle session expires around{' '}
          <span className="text-champagne-200">
            {new Date(sessionExpiry).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          . Activity in this tab safely extends it.
        </p>
      )}

      <form
        onSubmit={handleChangePassword}
        className="rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-5 space-y-4"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl text-champagne-100">Change Admin Password</h3>
            <p className="text-xs text-ivory-200/55 mt-1">Your current password is verified before any change.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowPasswords(!showPasswords)}
            className="p-2 rounded-full border border-ivory-50/15 text-ivory-200/70 hover:text-ivory-50 cursor-pointer"
            aria-label={showPasswords ? 'Hide passwords' : 'Show passwords'}
          >
            {showPasswords ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        <input
          type={showPasswords ? 'text' : 'password'}
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          placeholder="Current password"
          autoComplete="current-password"
          className="w-full px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type={showPasswords ? 'text' : 'password'}
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder="New password (10+ characters)"
            autoComplete="new-password"
            className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
          />
          <input
            type={showPasswords ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Confirm new password"
            autoComplete="new-password"
            className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
          />
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-ivory-200/50">
          <span className={strength.checks.length ? 'text-emerald-300/90' : ''}>10+ characters</span>
          <span className={strength.checks.upper ? 'text-emerald-300/90' : ''}>Uppercase</span>
          <span className={strength.checks.lower ? 'text-emerald-300/90' : ''}>Lowercase</span>
          <span className={strength.checks.number ? 'text-emerald-300/90' : ''}>Number</span>
        </div>

        {error && (
          <p className="flex items-start gap-2 text-xs text-blush-200">
            <AlertCircle size={14} className="shrink-0 mt-0.5" /> {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-champagne-200 text-midnight-950 text-xs font-semibold tracking-wider uppercase cursor-pointer disabled:opacity-50"
        >
          {busy ? <LoaderCircle size={14} className="animate-spin" /> : <Check size={14} />}
          {busy ? 'Updating…' : 'Update Password'}
        </button>
      </form>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-blush-300/25 bg-blush-300/[0.06] p-5">
        <div>
          <h3 className="font-serif text-xl text-ivory-50">Lock This Session</h3>
          <p className="text-xs text-ivory-200/60 mt-1">
            Closes Studio immediately. Your content stays safely saved.
          </p>
        </div>
        <button
          onClick={onLockAdmin}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-blush-300/45 text-blush-100 text-xs uppercase tracking-wider hover:bg-blush-300/15 cursor-pointer shrink-0"
        >
          <LockKeyhole size={14} /> Lock Studio
        </button>
      </div>

      <p className="text-[11px] text-ivory-200/45 leading-relaxed">
        Security note: this database-free static website uses local browser authentication to protect the admin interface. A determined person with source/device access can still inspect public site content. For private server-hosted media or multi-device accounts, use server-side authentication and authorization.
      </p>
    </div>
  );
}
