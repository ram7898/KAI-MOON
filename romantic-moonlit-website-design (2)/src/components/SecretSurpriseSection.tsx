import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Sparkles, Heart, Gift } from 'lucide-react';
import { SecretSurprise } from '../types/universe';
import { SectionHeader } from './SectionHeader';
import { WhiteLilySVG } from './WhiteLilySVG';
import { moonlightAudio } from '../utils/ambientAudio';

interface SecretSurpriseSectionProps {
  surprise: SecretSurprise;
  girlName: string;
  boyName: string;
}

export const SecretSurpriseSection: React.FC<SecretSurpriseSectionProps> = ({
  surprise,
  girlName,
  boyName,
}) => {
  const [inputCode, setInputCode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [shakeError, setShakeError] = useState(false);

  const triggerUnlock = () => {
    moonlightAudio.playGentleChime();
    setUnlocked(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputCode.trim().toLowerCase();
    const target = surprise.unlockCode.trim().toLowerCase();
    if (
      cleaned === target ||
      cleaned.includes('lily') ||
      cleaned === girlName.toLowerCase()
    ) {
      triggerUnlock();
    } else {
      setShakeError(true);
      setTimeout(() => setShakeError(false), 600);
    }
  };

  return (
    <section id="surprise" className="relative py-24 sm:py-36 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="Just Between Us"
          title="Secret"
          italicWord="Surprise"
          subtitle="Hidden quietly at the edge of our universe—a special promise reserved only for your eyes."
        />

        <AnimatePresence mode="wait">
          {!unlocked ? (
            /* Locked Vault State */
            <motion.div
              key="locked-vault"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }}
              viewport={{ once: true }}
              className="relative rounded-[36px] glass-midnight border border-champagne-300/30 p-8 sm:p-14 text-center overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
            >
              {/* Soft Aura behind Lily */}
              <div className="absolute left-1/2 top-24 -translate-x-1/2 w-64 h-64 rounded-full bg-champagne-300/15 blur-[80px] pointer-events-none" />

              {/* Interactive Glowing Lily Unlock Button */}
              <motion.button
                onClick={triggerUnlock}
                whileHover={{ scale: 1.08, rotate: 6 }}
                whileTap={{ scale: 0.95 }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative mx-auto mb-6 cursor-pointer focus:outline-none group"
                aria-label="Click the glowing white lily to unlock the secret surprise"
              >
                <WhiteLilySVG size={150} glowing />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-midnight-950/80 border border-champagne-300/40 text-[10px] tracking-[0.22em] uppercase text-champagne-200 whitespace-nowrap opacity-90 group-hover:border-ivory-50">
                  <Sparkles size={10} /> Tap Lily
                </span>
              </motion.button>

              <div className="inline-flex items-center gap-2 text-xs tracking-[0.26em] uppercase text-blush-200 mb-3">
                <Lock size={13} />
                <span>A Secret Waiting For You</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-light text-ivory-50 mb-4">
                Unlock Your Surprise, <span className="italic text-champagne-200">{girlName}</span>
              </h3>

              <p className="text-sm text-ivory-200/75 font-light max-w-md mx-auto mb-8 leading-relaxed">
                {surprise.hint}
              </p>

              {/* Secret Code Form */}
              <motion.form
                onSubmit={handleSubmit}
                animate={shakeError ? { x: [-8, 8, -6, 6, 0] } : {}}
                transition={{ duration: 0.4 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
              >
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder='Hint: "lily"'
                  className="w-full sm:flex-1 px-5 py-3.5 rounded-full bg-midnight-950/70 border border-champagne-300/35 text-ivory-50 placeholder-ivory-200/35 text-sm text-center sm:text-left focus:outline-none focus:border-champagne-200"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-champagne-200 via-ivory-100 to-blush-200 text-midnight-950 text-xs font-semibold tracking-[0.2em] uppercase hover:shadow-[0_0_28px_rgba(229,210,170,0.55)] transition-all cursor-pointer"
                >
                  <Unlock size={14} />
                  <span>Unlock</span>
                </button>
              </motion.form>
            </motion.div>
          ) : (
            /* Unlocked Secret Reveal State with Burst Particles */
            <motion.div
              key="unlocked-reveal"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-[36px] overflow-hidden p-8 sm:p-14 text-center shadow-[0_36px_110px_rgba(0,0,0,0.75)]"
              style={{
                background:
                  'radial-gradient(circle at 50% 0%, rgba(229,210,170,0.22) 0%, rgba(19,27,46,0.95) 55%, rgba(11,17,32,0.98) 100%)',
                border: '1px solid rgba(229,210,170,0.55)',
              }}
            >
              {/* Celebration Star Sparkle Burst */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {Array.from({ length: 18 }, (_, i) => (
                  <motion.span
                    key={i}
                    initial={{
                      opacity: 1,
                      scale: 0,
                      x: '50%',
                      y: '40%',
                    }}
                    animate={{
                      opacity: [1, 1, 0],
                      scale: [0.4, 1.3, 0.8],
                      x: `${15 + ((i * 19) % 70)}%`,
                      y: `${10 + ((i * 23) % 80)}%`,
                    }}
                    transition={{ duration: 2.2, delay: i * 0.04, ease: 'easeOut' }}
                    className="absolute text-champagne-200"
                  >
                    <Sparkles size={14 + (i % 3) * 6} />
                  </motion.span>
                ))}
              </div>

              <div className="relative z-10">
                <div className="mx-auto w-20 h-20 rounded-full border border-champagne-200/60 bg-champagne-200/15 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(229,210,170,0.4)]">
                  <Gift size={32} className="text-champagne-100" />
                </div>

                <p className="text-xs tracking-[0.34em] uppercase text-champagne-200 mb-3">
                  Unlocked With Love
                </p>

                <h3 className="font-serif text-4xl sm:text-5xl font-light text-ivory-50 mb-5">
                  {surprise.title}
                </h3>

                <p className="font-serif italic text-xl sm:text-2xl text-blush-100/95 leading-relaxed max-w-2xl mx-auto mb-9">
                  “{surprise.message}”
                </p>

                {/* Vows Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto mb-10">
                  {surprise.vows.map((vow, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-ivory-50/[0.04] border border-champagne-300/25"
                    >
                      <Heart
                        size={16}
                        className="text-blush-300 fill-blush-300/40 shrink-0 mt-0.5"
                      />
                      <span className="text-sm text-ivory-100/90 font-light leading-relaxed">
                        {vow}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Redeemable Golden Ticket Voucher */}
                <div className="inline-flex flex-col items-center px-8 py-5 rounded-3xl border-2 border-dashed border-champagne-300/60 bg-gradient-to-r from-champagne-300/15 via-blush-200/10 to-champagne-300/15 backdrop-blur-md mb-6">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-champagne-200 mb-1.5">
                    Eternal Voucher · No Expiration
                  </span>
                  <span className="font-hand text-2xl sm:text-3xl text-ivory-50">
                    {surprise.datePromise}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs tracking-[0.22em] uppercase text-ivory-200/50">
                    Always & Forever, {boyName}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
