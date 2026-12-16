import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, Heart, BookOpen } from 'lucide-react';
import { LoveLetter } from '../types/universe';
import { SectionHeader } from './SectionHeader';
import { WhiteLilySVG } from './WhiteLilySVG';
import { moonlightAudio } from '../utils/ambientAudio';

interface LoveLetterSectionProps {
  letter: LoveLetter;
  girlName: string;
  boyName: string;
}

export const LoveLetterSection: React.FC<LoveLetterSectionProps> = ({
  letter,
  girlName,
  boyName,
}) => {
  const [isOpened, setIsOpened] = useState(false);
  const [useHandwritten, setUseHandwritten] = useState(true);

  const handleOpenLetter = () => {
    moonlightAudio.playGentleChime();
    setIsOpened(true);
  };

  return (
    <section id="letter" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="From The Deepest Corner Of My Heart"
          title="A Letter For"
          italicWord={girlName}
          subtitle="Words I have kept folded carefully for you—honest love, sincere regret where I fell short, and every promise I intend to keep."
        />

        <AnimatePresence mode="wait">
          {!isOpened ? (
            /* Closed Luxury Sealed Envelope State */
            <motion.div
              key="sealed-envelope"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center justify-center py-6"
            >
              <button
                onClick={handleOpenLetter}
                className="group relative w-full max-w-xl aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer transition-transform duration-500 hover:scale-[1.02] shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
                style={{
                  background:
                    'linear-gradient(155deg, #FBF8F1 0%, #EFE8D9 48%, #E6DCD0 100%)',
                  border: '1px solid rgba(198,164,98,0.45)',
                }}
                aria-label="Break wax seal to read Kai's letter"
              >
                {/* Delicate Gold Double Frame */}
                <div className="absolute inset-4 rounded-xl border border-champagne-400/35 pointer-events-none" />
                <div className="absolute inset-5 rounded-lg border border-champagne-400/18 pointer-events-none" />

                {/* Subtle Diagonal Envelope Flap Triangle */}
                <div
                  className="absolute inset-x-0 top-0 h-[55%] pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(217,192,140,0.18) 100%)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    borderBottom: '1px solid rgba(198,164,98,0.3)',
                  }}
                />

                {/* Top Corner Addressing */}
                <div className="absolute top-7 left-8 text-left pointer-events-none hidden sm:block">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-500/80">
                    For My Love
                  </p>
                  <p className="font-hand text-2xl text-midnight-800/85 mt-0.5">
                    Dearest {girlName}
                  </p>
                </div>

                {/* Watermark Lily */}
                <div className="absolute bottom-2 right-4 opacity-20 pointer-events-none">
                  <WhiteLilySVG size={95} />
                </div>

                {/* Center Pulsing Wax Seal */}
                <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center animate-wax-pulse transition-transform duration-500 group-hover:scale-110"
                    style={{
                      background:
                        'radial-gradient(circle at 35% 30%, #D99AA2 0%, #B46571 55%, #843F4A 100%)',
                      border: '2px solid rgba(229,210,170,0.65)',
                    }}
                  >
                    <Heart className="text-ivory-50/90 fill-ivory-50/20" size={28} />
                  </div>
                  <span className="mt-4 text-[11px] uppercase tracking-[0.28em] text-midnight-800/80 font-medium bg-ivory-50/60 px-4 py-1 rounded-full backdrop-blur-sm border border-champagne-400/25">
                    Tap Seal to Open
                  </span>
                </div>
              </button>

              <p className="mt-5 text-xs tracking-[0.2em] uppercase text-champagne-200/70">
                Handwritten by {boyName} · Sealed with a Promise
              </p>
            </motion.div>
          ) : (
            /* Opened Parchment Letter State */
            <motion.div
              key="opened-parchment"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative letter-parchment rounded-[28px] p-7 sm:p-12 md:p-16 text-midnight-900 overflow-hidden"
            >
              {/* Soft Top-Right Lily Watermark */}
              <div className="absolute -top-6 -right-6 opacity-18 pointer-events-none">
                <WhiteLilySVG size={190} />
              </div>

              {/* Font Style Toggle & Close Button */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-champagne-400/25">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-champagne-500">
                  <Feather size={14} />
                  {letter.dateLine}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setUseHandwritten(!useHandwritten)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-champagne-400/40 bg-ivory-50/70 hover:bg-champagne-100/60 text-midnight-800 text-[11px] tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    <BookOpen size={12} />
                    <span>{useHandwritten ? 'Serif View' : 'Handwritten'}</span>
                  </button>
                  <button
                    onClick={() => setIsOpened(false)}
                    className="px-3.5 py-1.5 rounded-full border border-blush-400/40 bg-blush-100/60 hover:bg-blush-200/70 text-midnight-800 text-[11px] tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Fold Letter
                  </button>
                </div>
              </div>

              {/* Letter Body */}
              <div className={`relative z-10 ${useHandwritten ? 'letter-lined' : ''}`}>
                <h3
                  className={`${
                    useHandwritten ? 'font-hand text-4xl sm:text-5xl' : 'font-serif italic text-3xl sm:text-4xl'
                  } text-midnight-900 mb-7`}
                >
                  {letter.salutation}
                </h3>

                <div className="space-y-6">
                  {letter.paragraphs.map((para, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.15 * index }}
                      className={
                        useHandwritten
                          ? 'font-hand text-[24px] sm:text-[27px] leading-[36px] text-midnight-900/90 tracking-[0.01em]'
                          : 'font-serif text-lg sm:text-[21px] leading-[1.85] text-midnight-900/88'
                      }
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                {/* Closing & Signature */}
                <div className="mt-12 pt-8 border-t border-champagne-400/20 flex flex-col items-start sm:items-end text-left sm:text-right">
                  <p
                    className={
                      useHandwritten
                        ? 'font-hand text-2xl sm:text-3xl text-midnight-800/85 mb-2'
                        : 'font-serif italic text-xl text-midnight-800/80 mb-2'
                    }
                  >
                    {letter.closing}
                  </p>
                  <p className="font-signature text-6xl sm:text-7xl text-[#8A4A55] drop-shadow-sm pr-2">
                    {letter.signature}
                  </p>
                </div>

                {/* Emotional Postscript */}
                <div className="mt-10 p-5 rounded-2xl bg-blush-100/55 border border-blush-300/40">
                  <p className="font-serif italic text-base sm:text-lg text-midnight-800/85 leading-relaxed">
                    {letter.ps}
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
