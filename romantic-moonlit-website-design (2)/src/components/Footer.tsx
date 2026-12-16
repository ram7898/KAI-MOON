import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { WhiteLilySVG } from './WhiteLilySVG';

interface FooterProps {
  boyName: string;
  girlName: string;
  onOpenStudio: () => void;
}

export const Footer: React.FC<FooterProps> = ({ boyName, girlName, onOpenStudio }) => {
  return (
    <footer className="relative py-20 px-5 sm:px-8 border-t border-champagne-300/15 overflow-hidden text-center">
      <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
        <div className="mb-5 opacity-80">
          <WhiteLilySVG size={72} glowing />
        </div>

        <p className="font-signature text-5xl sm:text-6xl text-champagne-100 mb-3">
          {girlName} & {boyName}
        </p>

        <p className="font-serif italic text-lg text-blush-100/80 mb-6">
          “A Little World Made With Love — crafted beneath every star for you.”
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-champagne-300/30 text-xs tracking-[0.2em] uppercase text-ivory-200 hover:bg-ivory-50/5 hover:text-ivory-50 transition-colors cursor-pointer"
          >
            <ArrowUp size={13} /> Back to Top
          </button>
          <button
            onClick={onOpenStudio}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-blush-300/30 text-xs tracking-[0.2em] uppercase text-blush-100 hover:bg-blush-300/10 transition-colors cursor-pointer"
          >
            Kai’s Studio
          </button>
        </div>

        <p className="text-[11px] tracking-[0.2em] uppercase text-ivory-200/45 flex items-center gap-1.5">
          Made with <Heart size={11} className="text-blush-300 fill-blush-300" /> by {boyName} · Forever yours
        </p>
      </div>
    </footer>
  );
};
