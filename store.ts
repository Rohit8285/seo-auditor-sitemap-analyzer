import { create } from 'zustand';
import type { AuditResult, AnalysisPhase } from './types';

interface AppStore {
  url: string;
  setUrl: (url: string) => void;
  phase: AnalysisPhase;
  setPhase: (phase: AnalysisPhase) => void;
  result: AuditResult | null;
  setResult: (result: AuditResult | null) => void;
  error: string | null;
  setError: (error: string | null) => void;
  history: AuditResult[];
  addToHistory: (result: AuditResult) => void;
  clearHistory: () => void;
  activeTab: 'overview' | 'sitemap' | 'seo' | 'history';
  setActiveTab: (tab: 'overview' | 'sitemap' | 'seo' | 'history') => void;
}

export const useAppStore = create<AppStore>((set) => ({
  url: '',
  setUrl: (url) => set({ url }),
  phase: 'idle',
  setPhase: (phase) => set({ phase }),
  result: null,
  setResult: (result) => set({ result }),
  error: null,
  setError: (error) => set({ error }),
  history: [],
  addToHistory: (result) =>
    set((state) => ({ history: [result, ...state.history].slice(0, 20) })),
  clearHistory: () => set({ history: [] }),
  activeTab: 'overview',
  setActiveTab: (activeTab) => set({ activeTab }),
}));
