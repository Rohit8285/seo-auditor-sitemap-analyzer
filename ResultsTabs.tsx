import { motion } from 'framer-motion';
import { BarChart3, Map, FileText, Clock } from 'lucide-react';
import { useAppStore } from '../store';
import OverviewPanel from './OverviewPanel';
import SitemapPanel from './SitemapPanel';
import SEOPanel from './SEOPanel';
import HistoryPanel from './HistoryPanel';

const tabs = [
  { id: 'overview' as const, label: 'Overview', icon: BarChart3 },
  { id: 'sitemap' as const, label: 'Sitemap', icon: Map },
  { id: 'seo' as const, label: 'SEO Meta', icon: FileText },
  { id: 'history' as const, label: 'History', icon: Clock },
];

export default function ResultsTabs() {
  const { activeTab, setActiveTab, result } = useAppStore();

  return (
    <div className="space-y-6">
      {/* Tab Bar */}
      <div className="flex items-center gap-1 bg-bg-card border border-border rounded-xl p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-text'
                : 'text-text-muted hover:text-text-dim'
            }`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-bg-elevated border border-border rounded-lg"
                transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              <tab.icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{tab.label}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {activeTab === 'overview' && <OverviewPanel />}
        {activeTab === 'sitemap' && <SitemapPanel />}
        {activeTab === 'seo' && <SEOPanel />}
        {activeTab === 'history' && <HistoryPanel />}
      </motion.div>
    </div>
  );
}
