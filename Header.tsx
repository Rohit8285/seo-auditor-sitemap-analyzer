import { motion } from 'framer-motion';
import { Globe, Search, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative border-b border-border py-6">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Search className="w-5 h-5 text-bg" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-success pulse-dot" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-text">
              SEO Auditor
            </h1>
            <p className="text-[11px] font-mono text-text-muted tracking-widest uppercase">
              Sitemap Analyzer v2.0
            </p>
          </div>
        </motion.div>

        <motion.div
          className="hidden sm:flex items-center gap-4 text-xs font-mono text-text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-primary" />
            HTTP Analysis
          </span>
          <span className="text-border">|</span>
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-accent" />
            SEO Metadata
          </span>
        </motion.div>
      </div>
    </header>
  );
}
