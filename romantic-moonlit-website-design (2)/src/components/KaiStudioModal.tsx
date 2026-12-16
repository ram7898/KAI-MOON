import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Trash2,
  Mic,
  Square,
  Download,
  Upload,
  RotateCcw,
  Image as ImageIcon,
  MessageSquareHeart,
  CalendarHeart,
  Feather,
  Volume2,
  Check,
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react';
import { UniverseData, MemoryItem, LoveNote, TimelineEvent, VoiceMessage } from '../types/universe';
import { AdminSecurityPanel } from './AdminSecurityPanel';

interface KaiStudioModalProps {
  isOpen: boolean;
  initialTab?: StudioTab;
  data: UniverseData;
  onClose: () => void;
  onUpdateData: (newData: UniverseData) => void;
  onResetDefault: () => void;
  onLockAdmin: () => void;
}

export type StudioTab = 'memories' | 'notes' | 'timeline' | 'voices' | 'letter' | 'security' | 'backup';

export const KaiStudioModal: React.FC<KaiStudioModalProps> = ({
  isOpen,
  initialTab = 'memories',
  data,
  onClose,
  onUpdateData,
  onResetDefault,
  onLockAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>(initialTab);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  // New Memory State
  const [memType, setMemType] = useState<'photo' | 'video'>('photo');
  const [memUrl, setMemUrl] = useState('');
  const [memTitle, setMemTitle] = useState('');
  const [memDate, setMemDate] = useState('');
  const [memLocation, setMemLocation] = useState('');
  const [memCaption, setMemCaption] = useState('');

  // New Note State
  const [noteCategory, setNoteCategory] = useState<LoveNote['category']>('Shayari');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteText, setNoteText] = useState('');
  const [noteTranslation, setNoteTranslation] = useState('');
  const [noteDate, setNoteDate] = useState('Just written');

  // New Timeline State
  const [tlDate, setTlDate] = useState('');
  const [tlTitle, setTlTitle] = useState('');
  const [tlLocation, setTlLocation] = useState('');
  const [tlTag, setTlTag] = useState('Memory');
  const [tlDesc, setTlDesc] = useState('');
  const [tlQuote, setTlQuote] = useState('');

  // Voice Message Recorder State
  const [voiceTitle, setVoiceTitle] = useState('');
  const [voiceMood, setVoiceMood] = useState('Soft & Loving');
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [voiceAudioUrl, setVoiceAudioUrl] = useState<string | undefined>(undefined);
  const [voiceDuration, setVoiceDuration] = useState('00:30');
  const [isRecording, setIsRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  // Letter Editing State
  const [letterText, setLetterText] = useState(data.letter.paragraphs.join('\n\n'));
  const [letterSalutation, setLetterSalutation] = useState(data.letter.salutation);
  const [letterClosing, setLetterClosing] = useState(data.letter.closing);
  const [letterPs, setLetterPs] = useState(data.letter.ps);

  const showToast = (msg: string) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(null), 2600);
  };

  // Sync tab when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setLetterText(data.letter.paragraphs.join('\n\n'));
      setLetterSalutation(data.letter.salutation);
      setLetterClosing(data.letter.closing);
      setLetterPs(data.letter.ps);
    }
  }, [isOpen, initialTab, data.letter]);

  // Handle local image/video upload to Data URL
  const handleMediaFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4.5 * 1024 * 1024) {
      showToast('Tip: Files under 4MB save best in browser storage.');
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setMemUrl(reader.result);
        setMemType(file.type.startsWith('video') ? 'video' : 'photo');
        showToast('File loaded! Click Add Memory to save.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memUrl.trim() || !memTitle.trim()) return;
    const newItem: MemoryItem = {
      id: `m-${Date.now()}`,
      type: memType,
      url: memUrl.trim(),
      title: memTitle.trim(),
      date: memDate.trim() || 'A special day',
      location: memLocation.trim() || undefined,
      caption: memCaption.trim() || 'Forever treasured with you.',
    };
    onUpdateData({ ...data, memories: [newItem, ...data.memories] });
    setMemUrl('');
    setMemTitle('');
    setMemDate('');
    setMemLocation('');
    setMemCaption('');
    showToast('Memory added to gallery!');
  };

  const handleDeleteMemory = (id: string) => {
    onUpdateData({ ...data, memories: data.memories.filter((m) => m.id !== id) });
    showToast('Memory removed.');
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteText.trim()) return;
    const newNote: LoveNote = {
      id: `n-${Date.now()}`,
      category: noteCategory,
      title: noteTitle.trim(),
      text: noteText.trim(),
      translation: noteTranslation.trim() || undefined,
      date: noteDate.trim() || 'For Moon',
    };
    onUpdateData({ ...data, notes: [newNote, ...data.notes] });
    setNoteTitle('');
    setNoteText('');
    setNoteTranslation('');
    showToast('Love note added!');
  };

  const handleDeleteNote = (id: string) => {
    onUpdateData({ ...data, notes: data.notes.filter((n) => n.id !== id) });
    showToast('Note removed.');
  };

  const handleAddTimeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tlTitle.trim() || !tlDate.trim()) return;
    const newEv: TimelineEvent = {
      id: `t-${Date.now()}`,
      date: tlDate.trim(),
      title: tlTitle.trim(),
      location: tlLocation.trim() || 'Together',
      tag: tlTag.trim() || 'Memory',
      description: tlDesc.trim() || 'Another unforgettable moment with you.',
      quote: tlQuote.trim() || undefined,
    };
    onUpdateData({ ...data, timeline: [...data.timeline, newEv] });
    setTlDate('');
    setTlTitle('');
    setTlLocation('');
    setTlDesc('');
    setTlQuote('');
    showToast('Milestone added to timeline!');
  };

  const handleDeleteTimeline = (id: string) => {
    onUpdateData({ ...data, timeline: data.timeline.filter((t) => t.id !== id) });
    showToast('Milestone removed.');
  };

  // Live Browser Microphone Voice Recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            setVoiceAudioUrl(reader.result);
          }
        };
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
      setRecSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecSeconds((s) => s + 1);
      }, 1000);
    } catch {
      showToast('Microphone access unavailable. You can upload an audio file instead!');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
      const mins = Math.floor(recSeconds / 60).toString().padStart(2, '0');
      const secs = (recSeconds % 60).toString().padStart(2, '0');
      setVoiceDuration(`${mins}:${secs}`);
      showToast('Recording captured! Add a title & save below.');
    }
  };

  const handleAudioFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setVoiceAudioUrl(reader.result);
        showToast('Audio file loaded!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddVoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!voiceTitle.trim()) return;
    const newVoice: VoiceMessage = {
      id: `v-${Date.now()}`,
      title: voiceTitle.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      duration: voiceDuration,
      mood: voiceMood.trim() || 'From the Heart',
      transcript: voiceTranscript.trim() || 'Recorded just for you, Moon.',
      audioUrl: voiceAudioUrl,
    };
    onUpdateData({ ...data, voiceMessages: [newVoice, ...data.voiceMessages] });
    setVoiceTitle('');
    setVoiceTranscript('');
    setVoiceAudioUrl(undefined);
    setRecSeconds(0);
    showToast('Voice message saved!');
  };

  const handleDeleteVoice = (id: string) => {
    onUpdateData({ ...data, voiceMessages: data.voiceMessages.filter((v) => v.id !== id) });
    showToast('Voice message deleted.');
  };

  const handleSaveLetter = () => {
    const paragraphs = letterText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    onUpdateData({
      ...data,
      letter: {
        ...data.letter,
        salutation: letterSalutation.trim() || 'My Dearest Moon,',
        paragraphs,
        closing: letterClosing.trim(),
        ps: letterPs.trim(),
      },
    });
    showToast('Love letter updated!');
  };

  // Export JSON Backup
  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `moon-universe-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON downloaded!');
  };

  // Import JSON Backup
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && parsed.timeline && parsed.memories && parsed.letter) {
          onUpdateData(parsed);
          showToast('Universe backup restored!');
        } else {
          showToast('Invalid backup file.');
        }
      } catch {
        showToast('Could not read JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const tabs: { id: StudioTab; label: string; icon: React.ReactNode }[] = [
    { id: 'memories', label: 'Photos & Videos', icon: <ImageIcon size={15} /> },
    { id: 'notes', label: 'Notes & Shayari', icon: <MessageSquareHeart size={15} /> },
    { id: 'timeline', label: 'Timeline', icon: <CalendarHeart size={15} /> },
    { id: 'voices', label: 'Voice Notes', icon: <Mic size={15} /> },
    { id: 'letter', label: 'Love Letter', icon: <Feather size={15} /> },
    { id: 'security', label: 'Security', icon: <ShieldCheck size={15} /> },
    { id: 'backup', label: 'Backup', icon: <Download size={15} /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-midnight-950/88 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[30px] glass-midnight border border-champagne-300/35 shadow-[0_32px_100px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-champagne-300/20 bg-midnight-900/90">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-ivory-50">
                  Kai’s <span className="italic text-champagne-200">Studio</span>
                </h2>
                <p className="text-xs text-ivory-200/60 mt-0.5">
                  Add photos, videos, voice recordings & messages — saved locally, no database needed.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={onLockAdmin}
                  title="Lock Studio and end this admin session"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-blush-300/30 text-blush-100 hover:bg-blush-300/10 text-[11px] tracking-wider uppercase cursor-pointer"
                >
                  <LockKeyhole size={15} />
                  <span className="hidden sm:inline">Lock</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full border border-ivory-50/15 hover:bg-ivory-50/10 text-ivory-50 cursor-pointer"
                  aria-label="Close studio"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Toast Notification */}
            <AnimatePresence>
              {savedToast && (
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="absolute top-20 right-6 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-champagne-200 text-midnight-950 text-xs font-medium shadow-xl"
                >
                  <Check size={14} /> {savedToast}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tab Bar */}
            <div className="flex items-center gap-2 px-5 sm:px-8 py-3.5 border-b border-champagne-300/15 overflow-x-auto bg-midnight-950/60">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-champagne-200 to-blush-200 text-midnight-950 font-semibold'
                      : 'text-ivory-200/75 hover:bg-ivory-50/5 hover:text-ivory-50 border border-champagne-300/15'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
              {/* TAB: MEMORIES */}
              {activeTab === 'memories' && (
                <div className="space-y-8">
                  <form
                    onSubmit={handleAddMemory}
                    className="rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-5 space-y-4"
                  >
                    <h3 className="font-serif text-xl text-champagne-100">Add a New Photo or Video Memory</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <select
                        value={memType}
                        onChange={(e) => setMemType(e.target.value as 'photo' | 'video')}
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
                      >
                        <option value="photo">Photo</option>
                        <option value="video">Video</option>
                      </select>

                      <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-champagne-300/45 bg-champagne-300/5 hover:bg-champagne-300/15 text-xs text-champagne-100 cursor-pointer">
                        <Upload size={14} />
                        <span>Upload Photo/Video from Device</span>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          onChange={handleMediaFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <input
                      type="text"
                      value={memUrl}
                      onChange={(e) => setMemUrl(e.target.value)}
                      placeholder="Or paste image/video URL (https://...)"
                      className="w-full px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 placeholder-ivory-200/35 text-sm focus:outline-none focus:border-champagne-200"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        value={memTitle}
                        onChange={(e) => setMemTitle(e.target.value)}
                        placeholder="Title (required)"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
                      />
                      <input
                        type="text"
                        value={memDate}
                        onChange={(e) => setMemDate(e.target.value)}
                        placeholder="Date (e.g. June 12)"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
                      />
                      <input
                        type="text"
                        value={memLocation}
                        onChange={(e) => setMemLocation(e.target.value)}
                        placeholder="Location (optional)"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={memCaption}
                      onChange={(e) => setMemCaption(e.target.value)}
                      placeholder="Write a heartfelt caption..."
                      className="w-full px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm focus:outline-none focus:border-champagne-200"
                    />

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-champagne-200 text-midnight-950 text-xs font-semibold tracking-wider uppercase hover:bg-ivory-50 cursor-pointer"
                    >
                      <Plus size={14} /> Add Memory
                    </button>
                  </form>

                  <div className="space-y-3">
                    <h4 className="text-xs uppercase tracking-[0.22em] text-ivory-200/60">
                      Existing Gallery ({data.memories.length})
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {data.memories.map((m) => (
                        <div
                          key={m.id}
                          className="flex items-center justify-between gap-3 p-3 rounded-xl bg-midnight-950/60 border border-ivory-50/10"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-midnight-800 shrink-0">
                              {m.type === 'video' ? (
                                <div className="w-full h-full flex items-center justify-center text-champagne-200">
                                  <Volume2 size={18} />
                                </div>
                              ) : (
                                <img src={m.url} alt="" className="w-full h-full object-cover" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm text-ivory-50 truncate">{m.title}</p>
                              <p className="text-xs text-ivory-200/50 truncate">{m.date}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDeleteMemory(m.id)}
                            className="p-2 text-blush-300/70 hover:text-blush-200 cursor-pointer"
                            aria-label="Delete memory"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: NOTES & SHAYARI */}
              {activeTab === 'notes' && (
                <div className="space-y-8">
                  <form
                    onSubmit={handleAddNote}
                    className="rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-5 space-y-4"
                  >
                    <h3 className="font-serif text-xl text-champagne-100">Write a Love Note or Shayari</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <select
                        value={noteCategory}
                        onChange={(e) => setNoteCategory(e.target.value as LoveNote['category'])}
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      >
                        <option value="Shayari">Shayari</option>
                        <option value="Love Note">Love Note</option>
                        <option value="Promise">Promise</option>
                        <option value="Midnight Thought">Midnight Thought</option>
                      </select>
                      <input
                        type="text"
                        required
                        value={noteTitle}
                        onChange={(e) => setNoteTitle(e.target.value)}
                        placeholder="Title (required)"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      />
                      <input
                        type="text"
                        value={noteDate}
                        onChange={(e) => setNoteDate(e.target.value)}
                        placeholder="Label / Date"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      />
                    </div>
                    <textarea
                      rows={3}
                      required
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Write your poetic words or shayari..."
                      className="w-full px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                    />
                    <input
                      type="text"
                      value={noteTranslation}
                      onChange={(e) => setNoteTranslation(e.target.value)}
                      placeholder="Optional English translation (for Shayari)"
                      className="w-full px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-champagne-200 text-midnight-950 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                    >
                      <Plus size={14} /> Save Note
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {data.notes.map((n) => (
                      <div
                        key={n.id}
                        className="flex items-start justify-between gap-4 p-4 rounded-xl bg-midnight-950/60 border border-ivory-50/10"
                      >
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-champagne-200">
                            {n.category}
                          </span>
                          <p className="text-sm text-ivory-50 font-medium">{n.title}</p>
                          <p className="text-xs text-ivory-200/60 line-clamp-1 mt-0.5">{n.text}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteNote(n.id)}
                          className="p-2 text-blush-300/70 hover:text-blush-200 cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: TIMELINE */}
              {activeTab === 'timeline' && (
                <div className="space-y-8">
                  <form
                    onSubmit={handleAddTimeline}
                    className="rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-5 space-y-4"
                  >
                    <h3 className="font-serif text-xl text-champagne-100">Add a Relationship Milestone</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        value={tlDate}
                        onChange={(e) => setTlDate(e.target.value)}
                        placeholder="Date (e.g. April 20)"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      />
                      <input
                        type="text"
                        required
                        value={tlTitle}
                        onChange={(e) => setTlTitle(e.target.value)}
                        placeholder="Milestone Title"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      />
                      <input
                        type="text"
                        value={tlLocation}
                        onChange={(e) => setTlLocation(e.target.value)}
                        placeholder="Location"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={tlTag}
                        onChange={(e) => setTlTag(e.target.value)}
                        placeholder="Tag (e.g. Promise, Trip)"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      />
                      <input
                        type="text"
                        value={tlQuote}
                        onChange={(e) => setTlQuote(e.target.value)}
                        placeholder="Optional italic quote"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={tlDesc}
                      onChange={(e) => setTlDesc(e.target.value)}
                      placeholder="Story description..."
                      className="w-full px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-champagne-200 text-midnight-950 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                    >
                      <Plus size={14} /> Add Milestone
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {data.timeline.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between gap-4 p-4 rounded-xl bg-midnight-950/60 border border-ivory-50/10"
                      >
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-blush-200">
                            {t.date}
                          </span>
                          <p className="text-sm text-ivory-50 font-medium">{t.title}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteTimeline(t.id)}
                          className="p-2 text-blush-300/70 hover:text-blush-200 cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: VOICE MESSAGES */}
              {activeTab === 'voices' && (
                <div className="space-y-8">
                  <form
                    onSubmit={handleAddVoice}
                    className="rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-5 space-y-4"
                  >
                    <h3 className="font-serif text-xl text-champagne-100">Record or Upload Voice Message</h3>

                    {/* Live Mic Recorder Row */}
                    <div className="flex flex-wrap items-center gap-3">
                      {!isRecording ? (
                        <button
                          type="button"
                          onClick={startRecording}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blush-300/20 border border-blush-300/50 text-blush-100 text-xs uppercase tracking-wider hover:bg-blush-300/30 cursor-pointer"
                        >
                          <Mic size={14} /> Record from Microphone
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={stopRecording}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-500 text-ivory-50 text-xs uppercase tracking-wider animate-pulse cursor-pointer"
                        >
                          <Square size={14} /> Stop Recording ({recSeconds}s)
                        </button>
                      )}

                      <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-dashed border-champagne-300/45 text-xs text-champagne-100 cursor-pointer hover:bg-champagne-300/10">
                        <Upload size={14} />
                        <span>Upload Audio File (MP3/WAV)</span>
                        <input
                          type="file"
                          accept="audio/*"
                          onChange={handleAudioFileUpload}
                          className="hidden"
                        />
                      </label>

                      {voiceAudioUrl && (
                        <span className="text-xs text-emerald-300 inline-flex items-center gap-1">
                          <Check size={13} /> Audio Ready
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={voiceTitle}
                        onChange={(e) => setVoiceTitle(e.target.value)}
                        placeholder="Voice Message Title"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      />
                      <input
                        type="text"
                        value={voiceMood}
                        onChange={(e) => setVoiceMood(e.target.value)}
                        placeholder="Mood (e.g. Comforting)"
                        className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={voiceTranscript}
                      onChange={(e) => setVoiceTranscript(e.target.value)}
                      placeholder="Write the spoken words / transcript for Moon to read..."
                      className="w-full px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                    />

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-champagne-200 text-midnight-950 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                    >
                      <Plus size={14} /> Save Voice Message
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {data.voiceMessages.map((v) => (
                      <div
                        key={v.id}
                        className="flex items-center justify-between gap-4 p-4 rounded-xl bg-midnight-950/60 border border-ivory-50/10"
                      >
                        <div>
                          <p className="text-sm text-ivory-50 font-medium">{v.title}</p>
                          <p className="text-xs text-ivory-200/50">
                            {v.duration} · {v.audioUrl ? 'Real Audio Attached' : 'Script Only'}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteVoice(v.id)}
                          className="p-2 text-blush-300/70 hover:text-blush-200 cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: LOVE LETTER */}
              {activeTab === 'letter' && (
                <div className="space-y-4 rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-5">
                  <h3 className="font-serif text-xl text-champagne-100">Edit Your Love Letter</h3>
                  <input
                    type="text"
                    value={letterSalutation}
                    onChange={(e) => setLetterSalutation(e.target.value)}
                    placeholder="Salutation"
                    className="w-full px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                  />
                  <textarea
                    rows={9}
                    value={letterText}
                    onChange={(e) => setLetterText(e.target.value)}
                    placeholder="Separate paragraphs with a blank line..."
                    className="w-full px-4 py-3 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm leading-relaxed"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={letterClosing}
                      onChange={(e) => setLetterClosing(e.target.value)}
                      placeholder="Closing line"
                      className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                    />
                    <input
                      type="text"
                      value={letterPs}
                      onChange={(e) => setLetterPs(e.target.value)}
                      placeholder="Postscript (P.S.)"
                      className="px-4 py-2.5 rounded-xl bg-midnight-900 border border-champagne-300/25 text-ivory-50 text-sm"
                    />
                  </div>
                  <button
                    onClick={handleSaveLetter}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-champagne-200 text-midnight-950 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    <Check size={14} /> Update Love Letter
                  </button>
                </div>
              )}

              {/* TAB: SECURITY */}
              {activeTab === 'security' && (
                <AdminSecurityPanel onLockAdmin={onLockAdmin} onNotify={showToast} />
              )}

              {/* TAB: BACKUP */}
              {activeTab === 'backup' && (
                <div className="space-y-6 rounded-2xl bg-midnight-950/55 border border-champagne-300/20 p-6 text-center">
                  <h3 className="font-serif text-2xl text-ivory-50">Zero-Database Backup & Restore</h3>
                  <p className="text-sm text-ivory-200/70 max-w-md mx-auto leading-relaxed">
                    Everything you edit saves automatically in your browser’s private storage. Download a backup file anytime to move or share your universe snapshot across devices.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                    <button
                      onClick={handleExportJSON}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-champagne-200 text-midnight-950 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                    >
                      <Download size={14} /> Download Backup JSON
                    </button>

                    <label className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-champagne-300/40 text-champagne-100 text-xs tracking-wider uppercase cursor-pointer hover:bg-champagne-300/10">
                      <Upload size={14} /> Restore Backup JSON
                      <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                    </label>
                  </div>

                  <div className="pt-6 border-t border-ivory-50/10">
                    <button
                      onClick={() => {
                        onResetDefault();
                        showToast('Restored original sample content.');
                      }}
                      className="inline-flex items-center gap-2 text-xs text-blush-300/80 hover:text-blush-200 cursor-pointer"
                    >
                      <RotateCcw size={13} /> Reset to Original Sample Content
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
