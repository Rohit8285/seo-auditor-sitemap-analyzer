import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2, Globe, ArrowRight } from 'lucide-react';
import { useAppStore } from '../store';
import { analyzeWebsite } from '../lib/analyzer';
import type { AnalysisPhase } from '../types';

const phaseLabels: Record<string, string> = {
  'checking-status': 'Checking HTTP status...',
  'fetching-page': 'Fetching page content...',
  'analyzing-seo': 'Analyzing SEO metadata...',
  'finding-sitemap': 'Searching for sitemap...',
  'parsing-sitemap': 'Parsing sitemap URLs...',
  complete: 'Analysis complete!',
};

export default function UrlInput() {
  const { url, setUrl, phase, setPhase, setResult, setError, addToHistory, setActiveTab } =
    useAppStore();
  const [localPhase, setLocalPhase] = useState('');
  const isLoading = phase !== 'idle' && phase !== 'complete' && phase !== 'error';

  const handleAnalyze = async () => {
    if (!url.trim() || isLoading) return;
    setError(null);
    setResult(null);
    setActiveTab('overview');

    try {
      const result = await analyzeWebsite(url, (p) => {
        setPhase(p as AnalysisPhase);
        setLocalPhase(p);
      });
      setResult(result);
      addToHistory(result);
      setPhase('complete');
    } catch (err: any) {
      setError(err.message || 'Analysis failed');
      setPhase('error');
    }
  };

  return (
    <motion.div
      className="max-w-3xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="relative">
        <div className="flex items-center gap-2 bg-bg-card border border-border rounded-xl p-2 focus-within:border-primary focus-within:glow-primary transition-all duration-300">
          <div className="flex items-center gap-2 pl-3 text-text-muted">
            <Globe className="w-4 h-4" />
            <span className="text-xs font-mono hidden sm:inline">https://</span>
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            placeholder="Enter website URL (e.g. example.com)"
            className="flex-1 bg-transparent text-text placeholder-text-muted outline-none text-sm py-2 font-mono"
            disabled={isLoading}
          />
          <motion.button
            onClick={handleAnalyze}
            disabled={isLoading || !url.trim()}
            className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dim hover:from-primary hover:to-primary text-bg-card font-semibold text-sm px-5 py-2.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">
              {isLoading ? 'Analyzing' : 'Analyze'}
            </span>
            {!isLoading && <ArrowRight className="w-3.5 h-3.5" />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isLoading && localPhase && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3"
          >
            <div className="flex items-center gap-3 px-4 py-2.5 bg-bg-elevated rounded-lg border border-border">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-primary"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-text-dim">
                {phaseLabels[localPhase] || localPhase}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
