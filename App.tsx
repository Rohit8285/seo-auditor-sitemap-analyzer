import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import Header from './components/Header';
import UrlInput from './components/UrlInput';
import EmptyState from './components/EmptyState';
import ResultsTabs from './components/ResultsTabs';
import { useAppStore } from './store';

export default function App() {
  const { result, error, setError, phase } = useAppStore();
  const showResults = result && (phase === 'complete' || phase === 'error');

  return (
    <div className="min-h-screen bg-bg grid-bg">
      {/* Subtle gradient overlay at top */}
      <div className="fixed top-0 left-0 right-0 h-[300px] bg-gradient-to-b from-primary/[0.03] to-transparent pointer-events-none" />

      <div className="relative">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
          <UrlInput />

          {/* Error Banner */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="max-w-3xl mx-auto"
              >
                <div className="flex items-center gap-3 bg-error/10 border border-error/20 rounded-xl px-4 py-3">
                  <AlertTriangle className="w-4 h-4 text-error flex-shrink-0" />
                  <span className="text-sm text-error flex-1">{error}</span>
                  <button
                    onClick={() => setError(null)}
                    className="text-error/50 hover:text-error transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Content */}
          {showResults ? <ResultsTabs /> : <EmptyState />}
        </main>

        {/* Footer */}
        <footer className="border-t border-border py-6 mt-12">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] font-mono text-text-muted">
              SEO Auditor & Sitemap Analyzer — BCA Final Year Project
            </span>
            <span className="text-[11px] font-mono text-text-muted">
              Built with React + TypeScript + Tailwind CSS
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
