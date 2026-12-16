
import { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DEFAULT_UNIVERSE_DATA } from './data/defaultUniverse';
import { UniverseData } from './types/universe';
import { moonlightAudio } from './utils/ambientAudio';
import { supabase } from './utils/supabase';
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
const MEDIA_BUCKET = 'universe-media';

async function uploadDataUrls(value: any): Promise<any> {
  if (typeof value === 'string' && value.startsWith('data:')) {
    const response = await fetch(value);
    const blob = await response.blob();
    const extension = blob.type.split('/')[1]?.split(';')[0] || 'bin';
    const filePath = `uploads/${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(filePath, blob, {
        contentType: blob.type || 'application/octet-stream',
        upsert: false,
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from(MEDIA_BUCKET)
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  if (Array.isArray(value)) {
    return Promise.all(value.map(uploadDataUrls));
  }

  if (value && typeof value === 'object') {
    const result: Record<string, any> = {};
    for (const [key, item] of Object.entries(value)) {
      result[key] = await uploadDataUrls(item);
    }
    return result;
  }

  return value;
}

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState('story');
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('memories');
  const [adminGateOpen, setAdminGateOpen] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(() => hasValidAdminSession());
  const lastSessionTouchRef = useRef(0);
  const saveQueueRef = useRef(Promise.resolve());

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
      // Use default content if local data is unavailable.
    }
    return DEFAULT_UNIVERSE_DATA;
  });

  // Load saved content from Supabase and listen for changes from other devices.
  useEffect(() => {
    let active = true;

    const loadCloudData = async () => {
      const { data, error } = await supabase
        .from('universe_data')
        .select('content')
        .eq('id', 1)
        .maybeSingle();

      if (!active) return;

      if (error) {
        console.error('Could not load Supabase content:', error.message);
        return;
      }

      if (data?.content) {
        const cloudData = data.content as UniverseData;
        setUniverseData(cloudData);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudData));
        } catch {
          console.warn('Could not cache cloud content locally.');
        }
      }
    };

    loadCloudData();

    const channel = supabase
      .channel('universe-data-live-sync')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'universe_data',
          filter: 'id=eq.1',
        },
        (payload) => {
          if (!active || !payload.new) return;

          const cloudData = (payload.new as { content?: UniverseData }).content;
          if (!cloudData) return;

          setUniverseData(cloudData);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudData));
          } catch {
            console.warn('Could not cache live content locally.');
          }
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  // Save content and upload embedded media to Supabase Storage.
  const handleUpdateData = (newData: UniverseData) => {
    setUniverseData(newData);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch {
      console.warn('Local storage is full; cloud save will continue.');
    }

    saveQueueRef.current = saveQueueRef.current
      .then(async () => {
        const cloudData = await uploadDataUrls(newData);

        const { error } = await supabase
          .from('universe_data')
          .upsert(
            {
              id: 1,
              content: cloudData,
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'id' }
          );

        if (error) throw error;

        setUniverseData(cloudData);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudData));
        } catch {
          console.warn('Could not cache saved cloud content.');
        }
      })
      .catch((error) => {
        console.error('Cloud save failed:', error);
        window.alert(
          `Cloud save failed: ${error?.message || 'Please check your connection and login.'}`
        );
      });
  };

  const handleResetDefault = () => {
    const confirmed = window.confirm(
      'Reset all content to the default version? This will replace the cloud content too.'
    );
    if (!confirmed) return;

    handleUpdateData(DEFAULT_UNIVERSE_DATA);
  };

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
    void supabase.auth.signOut();
    setIsAdminUnlocked(false);
    setStudioOpen(false);
    setAdminGateOpen(false);
  };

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
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [hasEntered]);

  useEffect(() => {
    return () => moonlightAudio.stop();
  }, []);

  return (
    <div className="relative min-h-screen bg-midnight-900 text-ivory-50 selection:bg-champagne-300/30 selection:text-ivory-50">
      <CelestialBackground showPetals={true} intensity={hasEntered ? 'soft' : 'rich'} />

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

          <AdminGate
            isOpen={adminGateOpen}
            onClose={() => setAdminGateOpen(false)}
            onAuthenticated={handleAdminAuthenticated}
          />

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
