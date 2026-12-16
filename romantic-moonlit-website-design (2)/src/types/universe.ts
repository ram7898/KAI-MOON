export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  location: string;
  description: string;
  quote?: string;
  tag: string;
}

export interface LoveLetter {
  salutation: string;
  dateLine: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  ps: string;
}

export interface LoveNote {
  id: string;
  category: 'Shayari' | 'Love Note' | 'Promise' | 'Midnight Thought';
  title: string;
  text: string;
  translation?: string;
  date: string;
}

export interface MemoryItem {
  id: string;
  type: 'photo' | 'video';
  url: string;
  title: string;
  date: string;
  caption: string;
  location?: string;
}

export interface DreamItem {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  promises: string[];
}

export interface VoiceMessage {
  id: string;
  title: string;
  date: string;
  duration: string;
  mood: string;
  transcript: string;
  audioUrl?: string; // Data URL or external audio URL uploaded/recorded by Kai
}

export interface SecretSurprise {
  hint: string;
  unlockCode: string; // e.g. "lily" or "moon" or date
  title: string;
  message: string;
  vows: string[];
  datePromise: string;
}

export interface UniverseData {
  coupleNames: {
    boy: string;
    girl: string;
    flower: string;
    siteTitle: string;
    subtitle: string;
  };
  timeline: TimelineEvent[];
  letter: LoveLetter;
  notes: LoveNote[];
  memories: MemoryItem[];
  dreams: DreamItem[];
  voiceMessages: VoiceMessage[];
  surprise: SecretSurprise;
}
