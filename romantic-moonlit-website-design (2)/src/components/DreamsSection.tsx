import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { DreamItem } from '../types/universe';
import { SectionHeader } from './SectionHeader';

interface DreamsSectionProps {
  dreams: DreamItem[];
}

export const DreamsSection: React.FC<DreamsSectionProps> = ({ dreams }) => {
  return (
    <section id="dreams" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="Our Tomorrow"
          title="My Dreams With"
          italicWord="You"
          subtitle="Everything I picture when I close my eyes—not fleeting fantasies, but a quiet, luminous life I want to spend every decade building beside you."
        />

        <div className="space-y-20 sm:space-y-28 mt-14">
          {dreams.map((dream, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={dream.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${
                  reverse ? 'lg:[&>div:first-child]:order-2' : ''
                }`}
              >
                {/* Cinematic Framed Image */}
                <div className="lg:col-span-6 relative group">
                  <div className="absolute -inset-3 rounded-[34px] bg-gradient-to-tr from-champagne-300/18 via-blush-200/12 to-transparent blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <div className="relative rounded-[28px] overflow-hidden border border-champagne-300/30 shadow-[0_28px_80px_rgba(0,0,0,0.65)] aspect-[4/3]">
                    <img
                      src={dream.image}
                      alt={dream.title}
                      className="w-full h-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/65 via-transparent to-transparent" />
                    <div className="absolute top-5 left-5 px-3.5 py-1 rounded-full bg-midnight-950/70 border border-champagne-300/35 backdrop-blur-md text-[10px] tracking-[0.26em] uppercase text-champagne-200">
                      {dream.chapter}
                    </div>
                  </div>
                </div>

                {/* Editorial Content Column */}
                <div className="lg:col-span-6 text-left">
                  <div className="inline-flex items-center gap-2 text-xs tracking-[0.24em] uppercase text-blush-200/90 mb-3">
                    <Sparkles size={13} className="text-champagne-200" />
                    <span>{dream.subtitle}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-ivory-50 leading-tight mb-5">
                    {dream.title}
                  </h3>

                  <p className="text-sm sm:text-base text-ivory-200/80 font-light leading-relaxed mb-7">
                    {dream.description}
                  </p>

                  {/* Promises List */}
                  <ul className="space-y-3 pt-5 border-t border-champagne-300/15">
                    {dream.promises.map((promise, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-3 text-sm text-ivory-100/90 font-light"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-champagne-200 shrink-0 mt-0.5"
                        />
                        <span>{promise}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
