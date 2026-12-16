import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Mic, FileText, Plus, Volume2 } from 'lucide-react';
import { VoiceMessage } from '../types/universe';
import { SectionHeader } from './SectionHeader';
import { moonlightAudio } from '../utils/ambientAudio';

interface VoiceMessagesSectionProps {
  messages: VoiceMessage[];
  boyName: string;
  onAddVoiceClick: () => void;
}

export const VoiceMessagesSection: React.FC<VoiceMessagesSectionProps> = ({
  messages,
  boyName,
  onAddVoiceClick,
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sampleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (sampleTimerRef.current) {
        clearTimeout(sampleTimerRef.current);
      }
    };
  }, []);

  const handleTogglePlay = (msg: VoiceMessage) => {
    // Stop current playback if clicking same item
    if (playingId === msg.id) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (sampleTimerRef.current) {
        clearTimeout(sampleTimerRef.current);
        sampleTimerRef.current = null;
      }
      setPlayingId(null);
      return;
    }

    // Stop previous
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (sampleTimerRef.current) {
      clearTimeout(sampleTimerRef.current);
      sampleTimerRef.current = null;
    }

    setPlayingId(msg.id);
    setExpandedId(msg.id);

    if (msg.audioUrl) {
      const audio = new Audio(msg.audioUrl);
      audioRef.current = audio;
      audio.onended = () => setPlayingId(null);
      audio.play().catch(() => {
        // fallback chime
        moonlightAudio.playGentleChime();
      });
    } else {
      // Soft moonlight chime & simulated listening window for sample notes
      moonlightAudio.playGentleChime();
      sampleTimerRef.current = window.setTimeout(() => {
        setPlayingId(null);
      }, 9000);
    }
  };

  return (
    <section id="voices" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="Listen Close"
          title="Voice"
          italicWord="Messages"
          subtitle={`Soft late-night recordings from ${boyName}—for the nights when words on a screen aren’t quite enough and you just want to hear a familiar voice.`}
        />

        <div className="space-y-5">
          {messages.map((msg, idx) => {
            const isPlaying = playingId === msg.id;
            const isExpanded = expandedId === msg.id;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className={`rounded-[26px] glass-midnight border transition-all duration-500 p-6 sm:p-7 ${
                  isPlaying
                    ? 'border-champagne-200/60 shadow-[0_0_40px_rgba(217,192,140,0.2)]'
                    : 'border-champagne-300/20 hover:border-champagne-300/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  {/* Play / Pause Orb */}
                  <button
                    onClick={() => handleTogglePlay(msg)}
                    aria-label={isPlaying ? 'Pause voice note' : 'Play voice note'}
                    className={`relative shrink-0 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      isPlaying
                        ? 'bg-gradient-to-br from-champagne-200 to-blush-200 text-midnight-950 shadow-[0_0_24px_rgba(229,210,170,0.5)]'
                        : 'bg-champagne-300/15 border border-champagne-300/40 text-champagne-100 hover:bg-champagne-300/25'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause size={20} className="fill-current" />
                    ) : (
                      <Play size={20} className="fill-current ml-0.5" />
                    )}
                    {isPlaying && (
                      <span className="absolute inset-0 rounded-full border border-champagne-200/60 animate-ping" />
                    )}
                  </button>

                  {/* Title & Waveform */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-[10px] tracking-[0.22em] uppercase px-2.5 py-0.5 rounded-full bg-blush-300/15 border border-blush-300/30 text-blush-100">
                        {msg.mood}
                      </span>
                      <span className="text-[11px] text-ivory-200/55">{msg.date}</span>
                      {msg.audioUrl ? (
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300/90 uppercase tracking-wider">
                          <Volume2 size={10} /> Audio Recorded
                        </span>
                      ) : (
                        <span className="text-[10px] text-champagne-200/70 uppercase tracking-wider">
                          Sample Script · Add Audio in Studio
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl text-ivory-50 font-light truncate">
                      {msg.title}
                    </h3>

                    {/* Animated Decorative Waveform Bars */}
                    <div className="mt-3 flex items-center gap-1 h-7">
                      {Array.from({ length: 28 }, (_, i) => {
                        const baseHeight = 28 + Math.sin(i * 0.7) * 24 + (i % 3) * 14;
                        return (
                          <motion.span
                            key={i}
                            animate={
                              isPlaying
                                ? {
                                    height: [
                                      `${Math.max(20, baseHeight * 0.4)}%`,
                                      `${Math.min(100, baseHeight * 1.1)}%`,
                                      `${Math.max(20, baseHeight * 0.5)}%`,
                                    ],
                                  }
                                : { height: `${Math.max(18, baseHeight * 0.48)}%` }
                            }
                            transition={
                              isPlaying
                                ? {
                                    duration: 0.7 + (i % 4) * 0.15,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  }
                                : { duration: 0.3 }
                            }
                            className={`flex-1 max-w-[4px] rounded-full transition-colors ${
                              isPlaying
                                ? 'bg-gradient-to-t from-blush-300 via-champagne-200 to-ivory-50'
                                : 'bg-ivory-200/20'
                            }`}
                          />
                        );
                      })}
                      <span className="ml-3 text-xs text-champagne-200/80 tabular-nums shrink-0">
                        {msg.duration}
                      </span>
                    </div>
                  </div>

                  {/* Transcript Toggle */}
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : msg.id)}
                    className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-ivory-50/15 text-xs text-ivory-200/80 hover:bg-ivory-50/5 hover:text-ivory-50 transition-colors cursor-pointer shrink-0"
                  >
                    <FileText size={13} />
                    <span>{isExpanded ? 'Hide Words' : 'Read Words'}</span>
                  </button>
                </div>

                {/* Expandable Spoken Transcript */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-5 pt-5 border-t border-champagne-300/15"
                  >
                    <p className="font-serif italic text-lg sm:text-xl text-ivory-100/90 leading-relaxed">
                      {msg.transcript}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Record / Upload CTA for Kai */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <button
            onClick={onAddVoiceClick}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-champagne-300/35 bg-champagne-300/10 hover:bg-champagne-300/20 text-champagne-100 text-xs tracking-[0.2em] uppercase transition-all cursor-pointer"
          >
            <Mic size={14} />
            <span>Record or Upload Voice Message</span>
            <Plus size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
