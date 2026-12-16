import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Quote, Heart } from 'lucide-react';
import { LoveNote } from '../types/universe';
import { SectionHeader } from './SectionHeader';

interface LoveNotesSectionProps {
  notes: LoveNote[];
}

const CATEGORIES = ['All', 'Shayari', 'Love Note', 'Promise', 'Midnight Thought'] as const;

export const LoveNotesSection: React.FC<LoveNotesSectionProps> = ({ notes }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const filteredNotes =
    activeCategory === 'All'
      ? notes
      : notes.filter((n) => n.category === activeCategory);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="notes" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="Whispers & Poetry"
          title="Love Notes &"
          italicWord="Shayari"
          subtitle="Little fragments of devotion, midnight shayari, and quiet reminders you can read whenever your heart wants to feel held."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2 rounded-full text-xs tracking-[0.18em] uppercase transition-all cursor-pointer ${
                  isActive
                    ? 'text-midnight-950 font-medium'
                    : 'text-ivory-200/75 border border-champagne-300/20 hover:border-champagne-200/50 hover:text-ivory-50 bg-midnight-800/40'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="notes-filter-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-champagne-200 via-ivory-100 to-blush-200 shadow-[0_0_24px_rgba(229,210,170,0.45)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Notes Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredNotes.map((note, idx) => {
              const isLiked = !!likedIds[note.id];
              return (
                <motion.article
                  key={note.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.55, delay: idx * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col justify-between rounded-[28px] glass-midnight border border-champagne-300/20 p-7 sm:p-8 transition-colors hover:border-blush-200/45 shadow-[0_18px_50px_rgba(0,0,0,0.4)] overflow-hidden"
                >
                  {/* Soft Glowing Hover Sheen */}
                  <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-gradient-to-br from-champagne-300/15 via-blush-200/15 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.24em] uppercase text-champagne-200/90 px-3 py-1 rounded-full bg-champagne-300/10 border border-champagne-300/25">
                        <Sparkles size={10} />
                        {note.category}
                      </span>
                      <Quote size={18} className="text-blush-200/35" />
                    </div>

                    <h3 className="font-serif text-2xl text-ivory-50 font-light mb-4 group-hover:text-champagne-100 transition-colors">
                      {note.title}
                    </h3>

                    <p
                      className={`whitespace-pre-line leading-relaxed mb-4 ${
                        note.category === 'Shayari'
                          ? 'font-serif italic text-[21px] text-champagne-100/95'
                          : 'text-[15px] text-ivory-200/85 font-light'
                      }`}
                    >
                      {note.text}
                    </p>

                    {note.translation && (
                      <p className="text-xs italic text-blush-100/75 leading-relaxed pt-3 border-t border-champagne-300/12">
                        {note.translation}
                      </p>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-7 pt-4 border-t border-ivory-50/10 flex items-center justify-between">
                    <span className="text-[11px] tracking-[0.16em] uppercase text-ivory-200/50">
                      {note.date}
                    </span>

                    <button
                      onClick={() => toggleLike(note.id)}
                      aria-label="Save note to heart"
                      className="flex items-center gap-1.5 text-xs text-blush-200/80 hover:text-blush-100 transition-colors cursor-pointer"
                    >
                      <Heart
                        size={16}
                        className={`transition-transform duration-300 ${
                          isLiked
                            ? 'fill-blush-300 text-blush-300 scale-110'
                            : 'text-ivory-200/50 group-hover:text-blush-200'
                        }`}
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
