import { motion } from 'framer-motion';
import { Search, Globe, Map, FileText, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'HTTP Status Check',
    desc: 'Verify if the website is live and responding with 200 OK',
    color: '#0ea5e9',
  },
  {
    icon: Map,
    title: 'Sitemap Discovery',
    desc: 'Automatically find and parse XML sitemaps from multiple locations',
    color: '#8b5cf6',
  },
  {
    icon: FileText,
    title: 'SEO Metadata Analysis',
    desc: 'Extract and evaluate title, description, Open Graph tags & more',
    color: '#f59e0b',
  },
  {
    icon: Shield,
    title: 'SSL & Security',
    desc: 'Check HTTPS status and security headers',
    color: '#10b981',
  },
  {
    icon: Search,
    title: 'Content Structure',
    desc: 'Analyze heading hierarchy, images, and link distribution',
    color: '#ef4444',
  },
  {
    icon: Zap,
    title: 'Performance Metrics',
    desc: 'Measure response time and identify potential bottlenecks',
    color: '#6366f1',
  },
];

export default function EmptyState() {
  return (
    <div className="py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot" />
          Ready to analyze
        </div>
        <h2 className="text-2xl font-bold text-text mb-2">
          Enter a URL above to begin
        </h2>
        <p className="text-sm text-text-dim max-w-md mx-auto">
          Get comprehensive SEO insights, sitemap analysis, and performance metrics
          for any website.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            className="bg-bg-card border border-border rounded-xl p-4 hover:border-border-focus/20 transition-colors"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
              style={{ backgroundColor: `${f.color}15` }}
            >
              <f.icon className="w-4 h-4" style={{ color: f.color }} />
            </div>
            <h3 className="text-sm font-semibold text-text mb-1">{f.title}</h3>
            <p className="text-xs text-text-dim leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
