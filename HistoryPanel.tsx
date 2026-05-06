import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Trash2, Globe, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { useAppStore } from '../store';

export default function HistoryPanel() {
  const { history, clearHistory, setUrl, setActiveTab, setResult, setPhase } =
    useAppStore();

  const loadResult = (result: any) => {
    setUrl(result.url);
    setResult(result);
    setPhase('complete');
    setActiveTab('overview');
  };

  if (history.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-bg-card border border-border rounded-xl p-8 text-center"
      >
        <Clock className="w-12 h-12 text-text-muted mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-text mb-1">No History Yet</h3>
        <p className="text-sm text-text-dim">
          Your analyzed websites will appear here.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-text-muted">
          {history.length} analyses saved
        </span>
        <button
          onClick={clearHistory}
          className="flex items-center gap-1.5 text-xs text-error/70 hover:text-error transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear All
        </button>
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {history.map((item, i) => (
            <motion.button
              key={item.timestamp + item.url}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => loadResult(item)}
              className="w-full bg-bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-bg-elevated flex items-center justify-center">
                  <Globe className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-mono text-text truncate">
                    {item.url}
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] font-mono text-text-muted">
                      {new Date(item.timestamp).toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-[10px]">
                      {item.isLive ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-success" />
                          <span className="text-success">Live</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3 h-3 text-error" />
                          <span className="text-error">Down</span>
                        </>
                      )}
                    </span>
                    <span className="text-[10px] font-mono text-text-muted">
                      {item.sitemapUrls.length} sitemap URLs
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
