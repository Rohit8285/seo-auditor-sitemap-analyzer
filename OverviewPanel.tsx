import { motion } from 'framer-motion';
import {
  Globe,
  Clock,
  Shield,
  FileText,
  Link2,
  Map,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Gauge,
} from 'lucide-react';
import { useAppStore } from '../store';
import StatusBadge from './StatusBadge';

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
  delay,
}: {
  icon: any;
  label: string;
  value: string | number;
  sub?: string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-bg-card border border-border rounded-xl p-4 hover:border-border-focus/30 transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center`}
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="w-4.5 h-4.5" style={{ color }} />
        </div>
      </div>
      <div className="text-2xl font-bold text-text tracking-tight">{value}</div>
      <div className="text-xs text-text-muted mt-0.5">{label}</div>
      {sub && (
        <div className="text-[10px] font-mono text-text-muted/70 mt-1">{sub}</div>
      )}
    </motion.div>
  );
}

export default function OverviewPanel() {
  const result = useAppStore((s) => s.result);
  if (!result) return null;

  const { seoMetadata: seo } = result;

  const seoScore = calculateSEOScore(result);

  return (
    <div className="space-y-6">
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          icon={Gauge}
          label="SEO Score"
          value={`${seoScore}%`}
          sub={seoScore >= 70 ? 'Good' : seoScore >= 40 ? 'Needs Work' : 'Poor'}
          color={seoScore >= 70 ? '#10b981' : seoScore >= 40 ? '#f59e0b' : '#ef4444'}
          delay={0.1}
        />
        <StatCard
          icon={Clock}
          label="Response Time"
          value={`${result.responseTime}ms`}
          sub={result.responseTime < 500 ? 'Fast' : result.responseTime < 2000 ? 'Average' : 'Slow'}
          color="#0ea5e9"
          delay={0.15}
        />
        <StatCard
          icon={Map}
          label="Sitemap URLs"
          value={result.sitemapUrls.length}
          sub={result.sitemapFound ? 'Sitemap found' : 'No sitemap'}
          color="#8b5cf6"
          delay={0.2}
        />
        <StatCard
          icon={Link2}
          label="Total Links"
          value={seo.totalLinks}
          sub={`${seo.internalLinks} internal · ${seo.externalLinks} external`}
          color="#f59e0b"
          delay={0.25}
        />
      </div>

      {/* Status & Details */}
      <div className="grid md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-bg-card border border-border rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4 text-primary" />
            Connection Status
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-dim">HTTP Status</span>
              <StatusBadge code={result.statusCode} text={result.statusText} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-dim">SSL Certificate</span>
              <span
                className={`text-xs font-mono ${
                  result.sslValid ? 'text-success' : 'text-error'
                }`}
              >
                {result.sslValid ? '✓ Valid HTTPS' : '✗ No HTTPS'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-dim">Sitemap</span>
              <span
                className={`text-xs font-mono ${
                  result.sitemapFound ? 'text-success' : 'text-warning'
                }`}
              >
                {result.sitemapFound ? '✓ Found' : '✗ Not found'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-dim">Response Time</span>
              <span className="text-xs font-mono text-text">
                {result.responseTime}ms
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-bg-card border border-border rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4 text-accent" />
            Page Summary
          </h3>
          <div className="space-y-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-text-muted">
                Title
              </span>
              <p className="text-xs text-text mt-0.5 line-clamp-2 font-mono">
                {seo.title || '—'}
              </p>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-text-muted">
                Meta Description
              </span>
              <p className="text-xs text-text-dim mt-0.5 line-clamp-2">
                {seo.description || '—'}
              </p>
            </div>
            <div className="flex gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-text-muted">
                  Images
                </span>
                <p className="text-xs font-mono text-text">{seo.totalImages}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-text-muted">
                  Missing Alt
                </span>
                <p
                  className={`text-xs font-mono ${
                    seo.imgWithoutAlt > 0 ? 'text-warning' : 'text-success'
                  }`}
                >
                  {seo.imgWithoutAlt}
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-text-muted">
                  Headings
                </span>
                <p className="text-xs font-mono text-text">
                  H1:{seo.h1Count} H2:{seo.h2Count} H3:{seo.h3Count}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* SEO Checklist */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-bg-card border border-border rounded-xl p-5"
      >
        <h3 className="text-sm font-semibold text-text mb-4">SEO Checklist</h3>
        <div className="grid sm:grid-cols-2 gap-2">
          {getChecklist(result).map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-bg-elevated/50"
            >
              {item.pass ? (
                <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
              ) : item.warn ? (
                <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-error flex-shrink-0" />
              )}
              <span className="text-xs text-text-dim">{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function calculateSEOScore(result: any): number {
  let score = 0;
  const seo = result.seoMetadata;
  if (result.isLive) score += 15;
  if (result.sslValid) score += 10;
  if (seo.title) score += 10;
  if (seo.title && seo.title.length <= 60) score += 5;
  if (seo.description) score += 10;
  if (seo.description && seo.description.length <= 160) score += 5;
  if (seo.viewport) score += 5;
  if (seo.canonical) score += 5;
  if (seo.ogTitle) score += 5;
  if (seo.ogDescription) score += 5;
  if (seo.language) score += 5;
  if (seo.h1Count === 1) score += 5;
  if (seo.imgWithoutAlt === 0 && seo.totalImages > 0) score += 5;
  if (result.sitemapFound) score += 10;
  return Math.min(score, 100);
}

function getChecklist(result: any) {
  const seo = result.seoMetadata;
  return [
    { label: 'Website is live (200 OK)', pass: result.isLive, warn: false },
    { label: 'HTTPS enabled', pass: result.sslValid, warn: false },
    { label: 'Title tag present', pass: !!seo.title, warn: false },
    {
      label: `Title length (${seo.title?.length || 0}/60 chars)`,
      pass: seo.title && seo.title.length <= 60,
      warn: seo.title && seo.title.length > 60,
    },
    { label: 'Meta description present', pass: !!seo.description, warn: false },
    {
      label: `Description length (${seo.description?.length || 0}/160 chars)`,
      pass: seo.description && seo.description.length <= 160,
      warn: seo.description && seo.description.length > 160,
    },
    { label: 'Viewport meta tag', pass: !!seo.viewport, warn: false },
    { label: 'Canonical URL set', pass: !!seo.canonical, warn: false },
    { label: 'Open Graph title', pass: !!seo.ogTitle, warn: false },
    { label: 'Open Graph description', pass: !!seo.ogDescription, warn: false },
    { label: 'Language attribute', pass: !!seo.language, warn: false },
    {
      label: `Single H1 tag (found ${seo.h1Count})`,
      pass: seo.h1Count === 1,
      warn: seo.h1Count > 1,
    },
    {
      label: 'All images have alt text',
      pass: seo.imgWithoutAlt === 0 && seo.totalImages > 0,
      warn: seo.imgWithoutAlt > 0,
    },
    { label: 'XML Sitemap found', pass: result.sitemapFound, warn: false },
  ];
}
