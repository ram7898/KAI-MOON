import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { WhiteLilySVG } from './WhiteLilySVG';

interface WelcomePortalProps {
  boyName: string;
  girlName: string;
  subtitle: string;
  onEnter: () => void;
}

export const WelcomePortal: React.FC<WelcomePortalProps> = ({
  boyName,
  girlName,
  subtitle,
  onEnter,
}) => {
  return (
    <motion.section
      key="welcome-portal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-midnight-950"
    >
      {/* Background Hero Moonlight & White Lilies Artwork */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1.0, opacity: 0.72 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          src="./images/hero-moon-lilies.jpg"
          alt="Moonlit night with blooming white lilies"
          className="w-full h-full object-cover object-center"
        />
        {/* Luxury atmospheric radial overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(11,17,32,0.28) 0%, rgba(11,17,32,0.68) 55%, rgba(6,9,19,0.95) 100%)',
          }}
        />
      </div>

      {/* Decorative Animated Floating White Lilies in Corners */}
      <motion.div
        initial={{ opacity: 0, x: -30, rotate: -12 }}
        animate={{ opacity: 0.78, x: 0, rotate: -8 }}
        transition={{ duration: 1.6, delay: 0.4 }}
        className="absolute -bottom-10 -left-10 md:bottom-6 md:left-6 pointer-events-none animate-gentle-float"
      >
        <WhiteLilySVG size={180} glowing />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30, rotate: 16 }}
        animate={{ opacity: 0.78, x: 0, rotate: 10 }}
        transition={{ duration: 1.6, delay: 0.6 }}
        className="absolute -top-8 -right-8 md:top-8 md:right-10 pointer-events-none animate-gentle-float"
        style={{ animationDelay: '2s' }}
      >
        <WhiteLilySVG size={145} glowing />
      </motion.div>

      {/* Center Content Sanctuary */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Luminous Crescent / Moon Halo Emblem */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.25 }}
          className="mb-7 relative flex items-center justify-center"
        >
          <div className="w-20 h-20 rounded-full border border-champagne-300/40 bg-ivory-50/5 backdrop-blur-md flex items-center justify-center moon-glow">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="text-ivory-50">
              <path
                d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                fill="currentColor"
                fillOpacity="0.88"
              />
            </svg>
          </div>
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.95, 1.15, 0.95] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="absolute -top-1 -right-1 text-champagne-200"
          >
            <Sparkles size={16} />
          </motion.span>
        </motion.div>

        {/* Dedication Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="text-xs sm:text-sm uppercase tracking-[0.38em] text-champagne-200/90 font-light mb-5"
        >
          A Private Universe Crafted By {boyName}
        </motion.p>

        {/* Main Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.6 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-ivory-50 tracking-wide leading-[1.06] mb-5"
        >
          Welcome,{' '}
          <span className="italic font-normal text-champagne-100 drop-shadow-[0_0_24px_rgba(229,210,170,0.4)]">
            {girlName}
          </span>
        </motion.h1>

        {/* Poetic Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-32 h-px bg-gradient-to-r from-transparent via-champagne-300/80 to-transparent mb-6"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="font-serif italic text-xl sm:text-2xl text-blush-100/90 leading-relaxed max-w-lg mb-3"
        >
          “A Little World Made With Love”
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05 }}
          className="text-sm sm:text-base text-ivory-200/80 font-light leading-relaxed max-w-md mb-10"
        >
          {subtitle} Put on your favorite quiet smile, let the moonlight piano play softly, and step inside.
        </motion.p>

        {/* Magical Enter Button */}
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onEnter}
          className="group relative inline-flex items-center gap-3 px-9 py-4 rounded-full bg-gradient-to-r from-champagne-300/20 via-blush-200/20 to-champagne-300/20 border border-champagne-200/55 text-ivory-50 text-sm tracking-[0.22em] uppercase backdrop-blur-md transition-all duration-500 hover:border-ivory-50 hover:shadow-[0_0_38px_rgba(229,210,170,0.42)] cursor-pointer overflow-hidden"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-ivory-50/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <span className="relative z-10 font-medium">Enter Our World</span>
          <ArrowRight
            size={16}
            className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 text-champagne-200"
          />
        </motion.button>

        {/* Gentle Sound Hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ duration: 1, delay: 1.55 }}
          className="mt-5 text-[11px] tracking-[0.18em] uppercase text-ivory-200/60"
        >
          Includes gentle moonlight music · Toggle anytime inside
        </motion.p>
      </div>
    </motion.section>
  );
};
