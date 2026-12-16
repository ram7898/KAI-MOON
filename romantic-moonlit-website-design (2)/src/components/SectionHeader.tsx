import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  italicWord,
  subtitle,
  centered = true,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''} mb-14 sm:mb-16 px-4`}
    >
      <div
        className={`inline-flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.34em] text-champagne-200/90 mb-4 ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="w-6 h-px bg-champagne-300/60" />
        <span>{eyebrow}</span>
        <span className="w-6 h-px bg-champagne-300/60" />
      </div>

      <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-light text-ivory-50 leading-[1.08] tracking-wide mb-4">
        {title}{' '}
        {italicWord && (
          <span className="italic font-normal text-blush-200">{italicWord}</span>
        )}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base text-ivory-200/75 font-light leading-relaxed max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
