import { create } from 'zustand';

interface EEGDataPoint {
  timestamp: number;
  value: number;
  channel: string;
}

type ConnectionStatus = 'disconnected' | 'connecting' | 'live' | 'simulated';

export interface EmergencyContact {
  name: string;
  role: string;
  phone: string;
}

interface EEGStore {
  status: ConnectionStatus;
  data: EEGDataPoint[];
  isPreSeizure: boolean;
  
  // App Settings
  language: string;
  theme: 'light' | 'dark' | 'system';
  emergencyContacts: EmergencyContact[];
  
  // Offline / Parsed data
  offlineChannels: { channelName: string, samples: number[] }[];
  activeChannelIndex: number;
  playbackIndex: number;
  playbackRate: number; // Configurable frequency (Hz)
  sensitivity: number; // Configurable voltage multiplier (e.g. 1x, 2x, 5x)
  
  setStatus: (status: ConnectionStatus) => void;
  addDataPoint: (point: EEGDataPoint) => void;
  setPreSeizure: (isPreSeizure: boolean) => void;
  clearData: () => void;
  
  setLanguage: (lang: string) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  addEmergencyContact: (contact: EmergencyContact) => void;
  removeEmergencyContact: (phone: string) => void;
  
  loadParsedFile: (channels: { channelName: string, samples: number[] }[]) => void;
  clearParsedFile: () => void;
  setActiveChannelIndex: (index: number) => void;
  setPlaybackRate: (hz: number) => void;
  setSensitivity: (val: number) => void;
  incrementPlayback: () => void;
}

export const useEEGStore = create<EEGStore>((set) => ({
  status: 'disconnected',
  data: [],
  isPreSeizure: false,
  
  // Settings initialization
  language: 'en',
  theme: 'system',
  emergencyContacts: [
    { name: 'Dr. Sarah Miller', role: 'Neurologist', phone: '+1 555-0294' },
    { name: 'John Johnson', role: 'Primary Caregiver', phone: '+1 555-3920' },
  ],
  
  offlineChannels: [],
  activeChannelIndex: 0,
  playbackIndex: 0,
  playbackRate: 128, // Default MAX rate
  sensitivity: 20, // Default visually pleasing scale factor
  
  setStatus: (status) => set({ status }),
  addDataPoint: (point) => set((state) => ({ 
    data: [...state.data.slice(-400), point] // Keep last 400 points
  })),
  setPreSeizure: (isPreSeizure) => set({ isPreSeizure }),
  clearData: () => set({ data: [] }),
  
  setLanguage: (lang) => set({ language: lang }),
  setTheme: (theme) => set({ theme }),
  addEmergencyContact: (contact) => set((state) => ({ 
    emergencyContacts: [...state.emergencyContacts, contact] 
  })),
  removeEmergencyContact: (phone) => set((state) => ({ 
    emergencyContacts: state.emergencyContacts.filter(c => c.phone !== phone) 
  })),
  
  loadParsedFile: (channels) => set({
    offlineChannels: channels,
    activeChannelIndex: 0,
    playbackIndex: 0
  }),
  clearParsedFile: () => set({
    offlineChannels: [],
    activeChannelIndex: 0,
    playbackIndex: 0,
    status: 'disconnected'
  }),
  setActiveChannelIndex: (index) => set({ activeChannelIndex: index }),
  setPlaybackRate: (hz) => set({ playbackRate: hz }),
  setSensitivity: (val) => set({ sensitivity: val }),
  incrementPlayback: () => set((state) => ({
    playbackIndex: state.playbackIndex + 1
  })),
}));
