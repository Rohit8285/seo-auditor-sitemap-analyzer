import { motion } from 'framer-motion';
import {
  FileText,
  Image,
  Link2,
  Globe,
  Code2,
  Tag,
  Eye,
  Share2,
  Languages,
  Heading1,
  Heading2,
  Heading3,
} from 'lucide-react';
import { useAppStore } from '../store';

function MetaRow({
  icon: Icon,
  label,
  value,
  mono,
  color,
}: {
  icon: any;
  label: string;
  value: string;
  mono?: boolean;
  color?: string;
}) {
  return (
    <div className="flex items-start gap-3 px-4 py-3 border-b border-border/50 last:border-0 hover:bg-bg-elevated/30 transition-colors">
      <div
        className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{ backgroundColor: `${color || '#0ea5e9'}15` }}
      >
        <Icon className="w-3.5 h-3.5" style={{ color: color || '#0ea5e9' }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-0.5">
          {label}
        </div>
        <div
          className={`text-xs text-text break-all ${
            mono ? 'font-mono' : ''
          } ${!value ? 'text-text-muted italic' : ''}`}
        >
          {value || 'Not set'}
        </div>
      </div>
      {value && (
        <span className="text-[9px] font-mono text-text-muted bg-bg-elevated px-1.5 py-0.5 rounded flex-shrink-0">
          {value.length} chars
        </span>
      )}
    </div>
  );
}

export default function SEOPanel() {
  const result = useAppStore((s) => s.result);
  if (!result) return null;

  const seo = result.seoMetadata;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Basic Meta */}
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-bg-elevated/30">
          <h3 className="text-sm font-semibold text-text flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            Basic Meta Tags
          </h3>
        </div>
        <MetaRow icon={FileText} label="Title" value={seo.title} color="#0ea5e9" />
        <MetaRow
          icon={Eye}
          label="Meta Description"
          value={seo.description}
          color="#8b5cf6"
        />
        <MetaRow icon={Tag} label="Keywords" value={seo.keywords} color="#f59e0b" />
        <MetaRow
          icon={Link2}
          label="Canonical URL"
          value={seo.canonical}
          mono
          color="#10b981"
        />
        <MetaRow
          icon={Code2}
          label="Robots Directive"
          value={seo.robots}
          mono
          color="#ef4444"
        />
        <MetaRow
          icon={Globe}
          label="Viewport"
          value={seo.viewport}
          mono
          color="#0ea5e9"
        />
        <MetaRow
          icon={Languages}
          label="Language"
          value={seo.language}
          color="#6366f1"
        />
        <MetaRow
          icon={Code2}
          label="Character Set"
          value={seo.charset}
          mono
          color="#64748b"
        />
        <MetaRow
          icon={Code2}
          label="Generator"
          value={seo.generator}
          mono
          color="#64748b"
        />
      </div>

      {/* Open Graph */}
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-bg-elevated/30">
          <h3 className="text-sm font-semibold text-text flex items-center gap-2">
            <Share2 className="w-4 h-4 text-info" />
            Open Graph Tags
          </h3>
        </div>
        <MetaRow
          icon={FileText}
          label="OG Title"
          value={seo.ogTitle}
          color="#6366f1"
        />
        <MetaRow
          icon={Eye}
          label="OG Description"
          value={seo.ogDescription}
          color="#6366f1"
        />
        <MetaRow
          icon={Image}
          label="OG Image"
          value={seo.ogImage}
          mono
          color="#6366f1"
        />
      </div>

      {/* Content Stats */}
      <div className="bg-bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
          <Code2 className="w-4 h-4 text-accent" />
          Content Structure
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              icon: Heading1,
              label: 'H1 Tags',
              value: seo.h1Count,
              color: seo.h1Count === 1 ? '#10b981' : '#f59e0b',
            },
            { icon: Heading2, label: 'H2 Tags', value: seo.h2Count, color: '#0ea5e9' },
            { icon: Heading3, label: 'H3 Tags', value: seo.h3Count, color: '#8b5cf6' },
            {
              icon: Image,
              label: 'Total Images',
              value: seo.totalImages,
              color: '#f59e0b',
            },
            {
              icon: Image,
              label: 'Missing Alt',
              value: seo.imgWithoutAlt,
              color: seo.imgWithoutAlt > 0 ? '#ef4444' : '#10b981',
            },
            { icon: Link2, label: 'Total Links', value: seo.totalLinks, color: '#0ea5e9' },
            {
              icon: Link2,
              label: 'Internal Links',
              value: seo.internalLinks,
              color: '#10b981',
            },
            {
              icon: Link2,
              label: 'External Links',
              value: seo.externalLinks,
              color: '#f59e0b',
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-bg-elevated rounded-lg p-3 text-center"
            >
              <item.icon
                className="w-4 h-4 mx-auto mb-1.5"
                style={{ color: item.color }}
              />
              <div className="text-xl font-bold text-text">{item.value}</div>
              <div className="text-[10px] text-text-muted mt-0.5">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
