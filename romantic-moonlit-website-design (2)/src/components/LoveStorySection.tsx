import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CalendarHeart } from 'lucide-react';
import { TimelineEvent } from '../types/universe';
import { SectionHeader } from './SectionHeader';

interface LoveStorySectionProps {
  events: TimelineEvent[];
}

export const LoveStorySection: React.FC<LoveStorySectionProps> = ({ events }) => {
  return (
    <section id="story" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="Chapters Of Us"
          title="Our Love"
          italicWord="Story"
          subtitle="Every date, every quiet laugh, and every storm we gently walked through—woven into the constellation that brought me home to you."
        />

        {/* Timeline Spine Container */}
        <div className="relative mt-12">
          {/* Glowing Vertical Gold Line */}
          <div
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(217,192,140,0.6) 10%, rgba(233,197,200,0.5) 50%, rgba(217,192,140,0.6) 90%, transparent 100%)',
            }}
          />

          <div className="space-y-12 md:space-y-16">
            {events.map((event, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={event.id}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Empty Half Spacer for Desktop */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Glowing Star Node on Spine */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 z-20"
                  >
                    <div className="w-4 h-4 rounded-full bg-champagne-200 border-2 border-midnight-950 shadow-[0_0_16px_rgba(229,210,170,0.85)] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-ivory-50" />
                    </div>
                  </motion.div>

                  {/* Story Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 28, x: isLeft ? -18 : 18 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full md:w-1/2 pl-14 md:pl-0 ${
                      isLeft ? 'md:pr-12 lg:pr-16' : 'md:pl-12 lg:pl-16'
                    }`}
                  >
                    <div className="group relative rounded-3xl glass-midnight border border-champagne-300/20 p-6 sm:p-8 transition-all duration-500 hover:border-champagne-200/45 hover:shadow-[0_18px_50px_rgba(0,0,0,0.5)]">
                      {/* Corner Subtle Shimmer */}
                      <div className="absolute top-0 right-0 w-24 h-24 rounded-tr-3xl bg-gradient-to-bl from-blush-200/10 to-transparent pointer-events-none" />

                      {/* Tag & Date Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne-300/12 border border-champagne-300/30 text-[10px] tracking-[0.22em] uppercase text-champagne-200">
                          <CalendarHeart size={11} />
                          {event.tag}
                        </span>
                        <span className="font-serif italic text-lg text-blush-200">
                          {event.date}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory-50 leading-snug mb-2 group-hover:text-champagne-100 transition-colors">
                        {event.title}
                      </h3>

                      <div className="inline-flex items-center gap-1.5 text-xs text-ivory-200/60 mb-4">
                        <MapPin size={12} className="text-champagne-300/80" />
                        <span>{event.location}</span>
                      </div>

                      <p className="text-sm sm:text-[15px] text-ivory-200/80 font-light leading-relaxed mb-5">
                        {event.description}
                      </p>

                      {event.quote && (
                        <blockquote className="pt-4 border-t border-champagne-300/15 font-serif italic text-base sm:text-lg text-champagne-100/90 leading-relaxed">
                          {event.quote}
                        </blockquote>
                      )}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
