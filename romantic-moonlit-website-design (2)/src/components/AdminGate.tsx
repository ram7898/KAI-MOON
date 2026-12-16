
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, LockKeyhole, LoaderCircle, ShieldCheck, X } from 'lucide-react';
import { supabase } from '../utils/supabase';
import { createAdminSession } from '../utils/adminAuth';

interface AdminGateProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

export function AdminGate({ isOpen, onClose, onAuthenticated }: AdminGateProps) {
  const [email, setEmail] = useState('rambabujalaliya@gmail.com');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPassword('');
      setError('');
    }
  }, [isOpen]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setBusy(true);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) throw authError;

      createAdminSession();
      setPassword('');
      onAuthenticated();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Login failed. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  };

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
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md rounded-[30px] glass-midnight border border-champagne-300/35 shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
          >
            <button
              onClick={onClose}
              disabled={busy}
              className="absolute top-5 right-5 p-2 rounded-full border border-ivory-50/15 text-ivory-200 hover:text-ivory-50"
              aria-label="Close admin login"
            >
              <X size={18} />
            </button>

            <div className="px-6 sm:px-9 pt-9 pb-8">
              <div className="w-16 h-16 rounded-full border border-champagne-300/45 bg-champagne-300/10 flex items-center justify-center mb-6">
                <ShieldCheck size={28} className="text-champagne-200" />
              </div>

              <p className="text-[10px] tracking-[0.28em] uppercase text-champagne-200/80 mb-2">
                Private Admin Access
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl text-ivory-50 font-light mb-2">
                Welcome Back, Kai
              </h2>

              <p className="text-sm text-ivory-200/65 leading-relaxed mb-7">
                Sign in securely to unlock your private content studio.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block">
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-ivory-200/65 mb-2">
                    Admin Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    autoComplete="username"
                    className="w-full px-4 py-3.5 rounded-xl bg-midnight-950/75 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
                  />
                </label>

                <label className="block">
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-ivory-200/65 mb-2">
                    Admin Password
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your Supabase password"
                    required
                    autoComplete="current-password"
                    className="w-full px-4 py-3.5 rounded-xl bg-midnight-950/75 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
                  />
                </label>

                {error && (
                  <div className="flex items-start gap-2 text-xs text-blush-200">
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy || !email.trim() || !password}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-champagne-200 via-ivory-100 to-blush-200 text-midnight-950 text-xs font-semibold tracking-[0.18em] uppercase disabled:opacity-45"
                >
                  {busy ? (
                    <LoaderCircle size={16} className="animate-spin" />
                  ) : (
                    <LockKeyhole size={15} />
                  )}
                  {busy ? 'Verifying securely…' : 'Unlock Kai’s Studio'}
                </button>
              </form>

              <div className="mt-7 pt-5 border-t border-champagne-300/12 flex items-start gap-2.5 text-[10px] leading-relaxed text-ivory-200/45">
                <ShieldCheck size={14} className="shrink-0 mt-0.5 text-champagne-300/60" />
                <p>Secure Supabase authentication · Private Admin Access</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
