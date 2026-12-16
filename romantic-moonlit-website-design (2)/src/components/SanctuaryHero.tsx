import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Heart, Sparkles } from 'lucide-react';
import { WhiteLilySVG } from './WhiteLilySVG';

interface SanctuaryHeroProps {
  boyName: string;
  girlName: string;
  flower: string;
  subtitle: string;
}

export const SanctuaryHero: React.FC<SanctuaryHeroProps> = ({
  boyName,
  girlName,
  flower,
  subtitle,
}) => {
  return (
    <section className="relative min-h-[92vh] pt-28 pb-16 flex items-center justify-center overflow-hidden px-5 sm:px-8">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Poetic Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-champagne-300/30 bg-ivory-50/5 text-champagne-200 text-xs tracking-[0.26em] uppercase mb-7 backdrop-blur-sm">
            <Sparkles size={13} className="text-blush-200" />
            <span>Made Exclusively For {girlName}</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl xl:text-[72px] font-light text-ivory-50 leading-[1.04] tracking-wide mb-6">
            A Little World
            <br />
            Made With{' '}
            <span className="italic font-normal text-champagne-200 drop-shadow-[0_0_24px_rgba(229,210,170,0.3)]">
              Love
            </span>
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-blush-200/90 mb-5 leading-relaxed max-w-xl mx-auto lg:mx-0">
            “{subtitle}”
          </p>

          <p className="text-sm sm:text-base text-ivory-200/75 font-light leading-relaxed max-w-lg mx-auto lg:mx-0 mb-9">
            Every star here remembers your laugh. Every white lily blooms softly for your grace. Take your time wandering through our story, my letter to you, and every dream I am keeping safe for our future.
          </p>

          {/* Poetic Meta Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
            <div className="px-5 py-3 rounded-2xl glass-midnight border border-champagne-300/20 text-left">
              <p className="text-[10px] tracking-[0.24em] uppercase text-champagne-200/75">
                Created By
              </p>
              <p className="font-serif text-xl text-ivory-50 flex items-center gap-1.5">
                {boyName} <Heart size={13} className="text-blush-300 fill-blush-300/60" />
              </p>
            </div>

            <div className="px-5 py-3 rounded-2xl glass-midnight border border-champagne-300/20 text-left">
              <p className="text-[10px] tracking-[0.24em] uppercase text-champagne-200/75">
                Her Favorite Bloom
              </p>
              <p className="font-serif text-xl text-ivory-50">{flower}</p>
            </div>

            <div className="px-5 py-3 rounded-2xl glass-midnight border border-champagne-300/20 text-left">
              <p className="text-[10px] tracking-[0.24em] uppercase text-champagne-200/75">
                Always Yours
              </p>
              <p className="font-serif text-xl italic text-blush-100">Forever & Always</p>
            </div>
          </div>

          {/* CTA Actions */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              onClick={() =>
                document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-champagne-300/25 via-blush-200/20 to-champagne-300/25 border border-champagne-200/50 text-ivory-50 text-xs tracking-[0.22em] uppercase hover:border-ivory-50 hover:shadow-[0_0_28px_rgba(217,192,140,0.35)] transition-all cursor-pointer"
            >
              Read My Letter
            </button>
            <button
              onClick={() =>
                document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-7 py-3.5 rounded-full border border-ivory-50/20 text-ivory-200 text-xs tracking-[0.22em] uppercase hover:bg-ivory-50/5 hover:text-ivory-50 transition-all cursor-pointer"
            >
              Explore Our Story
            </button>
          </div>
        </motion.div>

        {/* Right Fine-Art Framed White Lily Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex justify-center"
        >
          {/* Floating Ambient Halo */}
          <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-champagne-300/15 via-blush-200/10 to-ivory-50/15 blur-3xl pointer-events-none" />

          {/* Arched Editorial Portrait Frame */}
          <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-t-[190px] rounded-b-[28px] overflow-hidden border border-champagne-300/35 shadow-[0_32px_90px_rgba(0,0,0,0.7)] group">
            <img
              src="./images/white-lily-bouquet.jpg"
              alt="Fresh blooming white Casablanca lilies in moonlight"
              className="w-full h-full object-cover transition-transform duration-[2500ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-midnight-950/15 to-transparent" />

            {/* Subtle Bottom Caption */}
            <div className="absolute bottom-6 left-6 right-6 text-center">
              <p className="font-hand text-3xl text-champagne-100 drop-shadow-md">
                For my dearest {girlName}
              </p>
              <p className="text-[11px] uppercase tracking-[0.25em] text-ivory-200/75 mt-1">
                Pure · Graceful · Unforgettable
              </p>
            </div>
          </div>

          {/* Floating Delicate SVG Lily Accent */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute -bottom-7 -left-4 md:-left-8 pointer-events-none"
          >
            <WhiteLilySVG size={92} glowing />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Prompt */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-champagne-200/60 hidden md:flex flex-col items-center gap-1 cursor-pointer"
        onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
};
