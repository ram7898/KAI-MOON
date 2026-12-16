import { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DEFAULT_UNIVERSE_DATA } from './data/defaultUniverse';
import { UniverseData } from './types/universe';
import { moonlightAudio } from './utils/ambientAudio';
import { CelestialBackground } from './components/CelestialBackground';
import { WelcomePortal } from './components/WelcomePortal';
import { Navbar } from './components/Navbar';
import { SanctuaryHero } from './components/SanctuaryHero';
import { LoveStorySection } from './components/LoveStorySection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { LoveNotesSection } from './components/LoveNotesSection';
import { MemoriesGallerySection } from './components/MemoriesGallerySection';
import { DreamsSection } from './components/DreamsSection';
import { VoiceMessagesSection } from './components/VoiceMessagesSection';
import { SecretSurpriseSection } from './components/SecretSurpriseSection';
import { KaiStudioModal, StudioTab } from './components/KaiStudioModal';
import { AdminGate } from './components/AdminGate';
import { Footer } from './components/Footer';
import {
  hasValidAdminSession,
  logoutAdmin,
  touchAdminSession,
} from './utils/adminAuth';

const STORAGE_KEY = 'moon-universe-data-v1';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState('story');
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('memories');
  const [adminGateOpen, setAdminGateOpen] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(() => hasValidAdminSession());
  const lastSessionTouchRef = useRef(0);

  const [universeData, setUniverseData] = useState<UniverseData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.timeline && parsed.memories && parsed.letter) {
          return parsed;
        }
      }
    } catch {
      // Fallback safely to default sample content
    }
    return DEFAULT_UNIVERSE_DATA;
  });

  // Persist edits automatically to localStorage (no database required)
  const handleUpdateData = (newData: UniverseData) => {
    setUniverseData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch {
      // Storage quota notice if user uploaded massive files
    }
  };

  const handleResetDefault = () => {
    setUniverseData(DEFAULT_UNIVERSE_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  // Start ambient music gracefully on entering the world
  const handleEnterWorld = () => {
    setHasEntered(true);
    moonlightAudio.playGentleChime();
    moonlightAudio.start();
    setIsMusicPlaying(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      moonlightAudio.stop();
      setIsMusicPlaying(false);
    } else {
      moonlightAudio.start();
      setIsMusicPlaying(true);
    }
  };

  const openStudioAt = (tab: StudioTab = 'memories') => {
    setStudioTab(tab);
    if (hasValidAdminSession()) {
      touchAdminSession();
      setIsAdminUnlocked(true);
      setAdminGateOpen(false);
      setStudioOpen(true);
    } else {
      setIsAdminUnlocked(false);
      setStudioOpen(false);
      setAdminGateOpen(true);
    }
  };

  const handleAdminAuthenticated = () => {
    touchAdminSession();
    setIsAdminUnlocked(true);
    setAdminGateOpen(false);
    setStudioOpen(true);
  };

  const handleLockAdmin = () => {
    logoutAdmin();
    setIsAdminUnlocked(false);
    setStudioOpen(false);
    setAdminGateOpen(false);
  };

  // Keep the admin session alive only while this tab is actively in use.
  // Expired or idle sessions close Studio and require authentication again.
  useEffect(() => {
    if (!isAdminUnlocked) return;

    const verifySession = () => {
      if (!hasValidAdminSession()) handleLockAdmin();
    };
    const handleActivity = () => {
      const now = Date.now();
      if (now - lastSessionTouchRef.current < 60000) return;
      lastSessionTouchRef.current = now;
      if (!touchAdminSession()) handleLockAdmin();
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') verifySession();
    };

    const interval = window.setInterval(verifySession, 15000);
    window.addEventListener('pointerdown', handleActivity, { passive: true });
    window.addEventListener('keydown', handleActivity);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('pointerdown', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [isAdminUnlocked]);

  // Track active section via IntersectionObserver for smooth Navbar pill highlight
  useEffect(() => {
    if (!hasEntered) return;
    const sectionIds = ['story', 'letter', 'notes', 'memories', 'dreams', 'voices', 'surprise'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [hasEntered]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      moonlightAudio.stop();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-midnight-900 text-ivory-50 selection:bg-champagne-300/30 selection:text-ivory-50">
      {/* Persistent Starry Moonlight Sky & Drifting White Lily Petals */}
      <CelestialBackground showPetals={true} intensity={hasEntered ? 'soft' : 'rich'} />

      {/* Welcome Entrance Portal */}
      <AnimatePresence>
        {!hasEntered && (
          <WelcomePortal
            boyName={universeData.coupleNames.boy}
            girlName={universeData.coupleNames.girl}
            subtitle={universeData.coupleNames.subtitle}
            onEnter={handleEnterWorld}
          />
        )}
      </AnimatePresence>

      {/* Main Sanctuary Experience */}
      {hasEntered && (
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar
            activeSection={activeSection}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
            onOpenStudio={() => openStudioAt('memories')}
            girlName={universeData.coupleNames.girl}
          />

          <main className="flex-1">
            <SanctuaryHero
              boyName={universeData.coupleNames.boy}
              girlName={universeData.coupleNames.girl}
              flower={universeData.coupleNames.flower}
              subtitle={universeData.coupleNames.subtitle}
            />

            <LoveStorySection events={universeData.timeline} />

            <LoveLetterSection
              letter={universeData.letter}
              girlName={universeData.coupleNames.girl}
              boyName={universeData.coupleNames.boy}
            />

            <LoveNotesSection notes={universeData.notes} />

            <MemoriesGallerySection
              memories={universeData.memories}
              onAddMemoryClick={() => openStudioAt('memories')}
            />

            <DreamsSection dreams={universeData.dreams} />

            <VoiceMessagesSection
              messages={universeData.voiceMessages}
              boyName={universeData.coupleNames.boy}
              onAddVoiceClick={() => openStudioAt('voices')}
            />

            <SecretSurpriseSection
              surprise={universeData.surprise}
              girlName={universeData.coupleNames.girl}
              boyName={universeData.coupleNames.boy}
            />
          </main>

          <Footer
            boyName={universeData.coupleNames.boy}
            girlName={universeData.coupleNames.girl}
            onOpenStudio={() => openStudioAt('memories')}
          />

          {/* Password gate is separate from Studio so locked admin UI never renders. */}
          <AdminGate
            isOpen={adminGateOpen}
            onClose={() => setAdminGateOpen(false)}
            onAuthenticated={handleAdminAuthenticated}
          />

          {/* Kai's Content Management Studio Modal — authenticated sessions only */}
          <KaiStudioModal
            isOpen={studioOpen && isAdminUnlocked}
            initialTab={studioTab}
            data={universeData}
            onClose={() => setStudioOpen(false)}
            onUpdateData={handleUpdateData}
            onResetDefault={handleResetDefault}
            onLockAdmin={handleLockAdmin}
          />
        </div>
      )}
    </div>
  );
}

export default App;
