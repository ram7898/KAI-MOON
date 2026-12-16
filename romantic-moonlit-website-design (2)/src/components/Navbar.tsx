import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, LockKeyhole, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenStudio: () => void;
  girlName: string;
}

const NAV_LINKS = [
  { id: 'story', label: 'Our Story' },
  { id: 'letter', label: 'The Letter' },
  { id: 'notes', label: 'Love Notes' },
  { id: 'memories', label: 'Memories' },
  { id: 'dreams', label: 'Dreams' },
  { id: 'voices', label: 'Voice' },
  { id: 'surprise', label: 'Secret' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isMusicPlaying,
  onToggleMusic,
  onOpenStudio,
  girlName,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-midnight-950/85 backdrop-blur-xl border-b border-champagne-300/15 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-midnight-950/70 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full border border-champagne-300/40 bg-ivory-50/5 flex items-center justify-center group-hover:border-champagne-200 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-champagne-200">
                <path
                  d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="font-serif text-xl sm:text-2xl tracking-wide text-ivory-50">
              {girlName}
              <span className="text-champagne-300 italic text-sm ml-1.5 hidden sm:inline">
                · with love
              </span>
            </span>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full bg-midnight-800/50 border border-champagne-300/15 px-3 py-1.5 backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                    active ? 'text-ivory-50' : 'text-ivory-200/70 hover:text-ivory-50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-champagne-300/20 to-blush-200/15 border border-champagne-300/35"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2.5">
            {/* Music Play / Pause Button */}
            <button
              onClick={onToggleMusic}
              title={isMusicPlaying ? 'Pause moonlight music' : 'Play moonlight music'}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-champagne-300/30 bg-midnight-800/60 hover:bg-midnight-700/80 hover:border-champagne-200/60 text-ivory-50 text-xs tracking-wider transition-all cursor-pointer backdrop-blur-md"
            >
              {isMusicPlaying ? (
                <>
                  <Volume2 size={15} className="text-champagne-200" />
                  <span className="hidden sm:inline text-champagne-100">Music On</span>
                  <span className="flex items-end gap-[2px] h-3 ml-0.5">
                    {[1, 2, 3].map((b) => (
                      <motion.span
                        key={b}
                        animate={{ height: ['35%', '100%', '45%'] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          delay: b * 0.2,
                        }}
                        className="w-[2px] bg-champagne-200 rounded-full"
                      />
                    ))}
                  </span>
                </>
              ) : (
                <>
                  <VolumeX size={15} className="text-ivory-200/70" />
                  <span className="hidden sm:inline text-ivory-200/80">Play Music</span>
                </>
              )}
            </button>

            {/* Kai's Content Manager Studio Trigger */}
            <button
              onClick={onOpenStudio}
              title="Securely unlock Kai's Studio to manage memories, photos, notes & voice messages"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-blush-300/30 bg-blush-300/10 hover:bg-blush-300/20 hover:border-blush-200/60 text-blush-100 text-xs tracking-wider transition-all cursor-pointer backdrop-blur-md"
            >
              <LockKeyhole size={14} />
              <span className="hidden sm:inline">Kai’s Studio</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-full border border-champagne-300/25 bg-midnight-800/70 text-ivory-50 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28 }}
            className="fixed top-[68px] left-4 right-4 z-40 lg:hidden rounded-3xl glass-midnight border border-champagne-300/25 p-5 shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-sm tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                    activeSection === link.id
                      ? 'bg-champagne-300/20 text-champagne-100 border border-champagne-300/30'
                      : 'text-ivory-200/80 hover:bg-ivory-50/5 hover:text-ivory-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
