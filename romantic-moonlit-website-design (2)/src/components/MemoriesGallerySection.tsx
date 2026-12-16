import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Play, Plus, X, Image as ImageIcon } from 'lucide-react';
import { MemoryItem } from '../types/universe';
import { SectionHeader } from './SectionHeader';

interface MemoriesGallerySectionProps {
  memories: MemoryItem[];
  onAddMemoryClick: () => void;
}

export const MemoriesGallerySection: React.FC<MemoriesGallerySectionProps> = ({
  memories,
  onAddMemoryClick,
}) => {
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);

  return (
    <section id="memories" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="Frozen Moments"
          title="Our"
          italicWord="Memories"
          subtitle="Photographs, quiet rainstorms, and clips I never want to lose—treasured inside our private gallery under the stars."
        />

        {/* Masonry-Inspired Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {memories.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (idx % 3) * 0.08 }}
              onClick={() => setSelectedMemory(item)}
              className="group relative cursor-pointer rounded-[26px] bg-ivory-50/[0.04] border border-champagne-300/20 p-3.5 transition-all duration-500 hover:border-champagne-200/50 hover:shadow-[0_24px_70px_rgba(0,0,0,0.65)] hover:-translate-y-1.5"
            >
              {/* Media Frame */}
              <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-midnight-950 mb-4">
                {item.type === 'video' ? (
                  <div className="relative w-full h-full">
                    <video
                      src={item.url}
                      muted
                      playsInline
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-midnight-950/35">
                      <div className="w-14 h-14 rounded-full border border-ivory-50/70 bg-ivory-50/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play size={22} className="text-ivory-50 fill-ivory-50 ml-1" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                )}

                {/* Subtle Gradient & Type Badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/65 via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-midnight-950/65 backdrop-blur-md border border-ivory-50/15 text-[10px] tracking-[0.2em] uppercase text-ivory-100">
                  {item.type === 'video' ? <Play size={10} /> : <ImageIcon size={10} />}
                  <span>{item.type}</span>
                </div>
              </div>

              {/* Caption Metadata */}
              <figcaption className="px-2 pb-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-champagne-200/80 mb-2 tracking-wide">
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={11} />
                    {item.date}
                  </span>
                  {item.location && (
                    <span className="inline-flex items-center gap-1 text-ivory-200/60">
                      <MapPin size={11} />
                      {item.location}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl text-ivory-50 font-light mb-2 group-hover:text-champagne-100 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-ivory-200/75 font-light leading-relaxed line-clamp-3">
                  {item.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}

          {/* Add New Memory Invite Card */}
          <motion.button
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onClick={onAddMemoryClick}
            className="min-h-[340px] rounded-[26px] border border-dashed border-champagne-300/35 bg-ivory-50/[0.02] hover:bg-champagne-300/[0.06] hover:border-champagne-200/65 flex flex-col items-center justify-center p-8 text-center transition-all duration-500 cursor-pointer group"
          >
            <div className="w-16 h-16 rounded-full border border-champagne-300/40 bg-champagne-300/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Plus size={26} className="text-champagne-200" />
            </div>
            <h3 className="font-serif text-2xl text-ivory-50 mb-2">
              Add a New Memory
            </h3>
            <p className="text-sm text-ivory-200/65 font-light max-w-xs">
              Open Kai’s Studio to upload new photographs, videos, dates, and heartfelt captions anytime.
            </p>
          </motion.button>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-midnight-950/92 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[28px] glass-midnight border border-champagne-300/30 overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedMemory(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-midnight-950/75 border border-ivory-50/20 text-ivory-50 hover:bg-champagne-300/20 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="aspect-[16/10] w-full bg-midnight-950 flex items-center justify-center">
                {selectedMemory.type === 'video' ? (
                  <video
                    src={selectedMemory.url}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <img
                    src={selectedMemory.url}
                    alt={selectedMemory.title}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 bg-midnight-900/95">
                <div className="flex flex-wrap items-center gap-4 text-xs text-champagne-200 tracking-wider uppercase mb-2">
                  <span>{selectedMemory.date}</span>
                  {selectedMemory.location && (
                    <span className="text-blush-200/80">· {selectedMemory.location}</span>
                  )}
                </div>
                <h3 className="font-serif text-3xl text-ivory-50 mb-3">
                  {selectedMemory.title}
                </h3>
                <p className="text-sm sm:text-base text-ivory-200/80 font-light leading-relaxed">
                  {selectedMemory.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
