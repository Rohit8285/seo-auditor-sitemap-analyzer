import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Map,
  ExternalLink,
  Search,
  ChevronDown,
  ChevronUp,
  FileText,
  Calendar,
  ArrowUpDown,
  Copy,
  Check,
} from 'lucide-react';
import { useAppStore } from '../store';
import type { SitemapUrl } from '../types';

type SortKey = 'loc' | 'lastmod' | 'priority';
type SortDir = 'asc' | 'desc';

export default function SitemapPanel() {
  const result = useAppStore((s) => s.result);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('loc');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [page, setPage] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const perPage = 25;

  const urls = result?.sitemapUrls || [];

  const filtered = useMemo(() => {
    let items = urls.filter((u) =>
      u.loc.toLowerCase().includes(search.toLowerCase())
    );
    items.sort((a, b) => {
      const aVal = a[sortKey] || '';
      const bVal = b[sortKey] || '';
      return sortDir === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    });
    return items;
  }, [urls, search, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const pageItems = filtered.slice(page * perPage, (page + 1) * perPage);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(0);
  };

  const copyUrl = (url: string, idx: number) => {
    navigator.clipboard.writeText(url);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  if (!result) return null;

  if (!result.sitemapFound) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-bg-card border border-border rounded-xl p-8 text-center"
      >
        <Map className="w-12 h-12 text-text-muted mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-text mb-1">No Sitemap Found</h3>
        <p className="text-sm text-text-dim max-w-md mx-auto">
          We checked common sitemap locations (sitemap.xml, robots.txt) but
          couldn't find an XML sitemap for this website.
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
      {/* Sitemap Info */}
      <div className="bg-bg-card border border-border rounded-xl p-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Map className="w-4 h-4 text-primary" />
          <span className="text-xs font-mono text-text-dim">Source:</span>
          <a
            href={result.sitemapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-primary hover:underline flex items-center gap-1 truncate max-w-[300px]"
          >
            {result.sitemapUrl}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <div className="text-xs text-text-muted font-mono">
          {urls.length} URLs found
        </div>
      </div>

      {/* Search & Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Filter URLs..."
            className="w-full bg-bg-card border border-border rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-text placeholder-text-muted outline-none focus:border-primary transition-colors"
          />
        </div>
        <span className="text-[10px] font-mono text-text-muted">
          Showing {pageItems.length} of {filtered.length}
        </span>
      </div>

      {/* Table */}
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg-elevated/50">
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-wider text-text-muted font-semibold w-8">
                  #
                </th>
                <th
                  className="text-left px-4 py-3 text-[10px] uppercase tracking-wider text-text-muted font-semibold cursor-pointer hover:text-text transition-colors"
                  onClick={() => toggleSort('loc')}
                >
                  <span className="flex items-center gap-1">
                    URL
                    <ArrowUpDown className="w-3 h-3" />
                  </span>
                </th>
                <th
                  className="text-left px-4 py-3 text-[10px] uppercase tracking-wider text-text-muted font-semibold cursor-pointer hover:text-text transition-colors hidden md:table-cell"
                  onClick={() => toggleSort('lastmod')}
                >
                  <span className="flex items-center gap-1">
                    Last Modified
                    <ArrowUpDown className="w-3 h-3" />
                  </span>
                </th>
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-wider text-text-muted font-semibold hidden lg:table-cell">
                  Freq
                </th>
                <th
                  className="text-left px-4 py-3 text-[10px] uppercase tracking-wider text-text-muted font-semibold cursor-pointer hover:text-text transition-colors hidden lg:table-cell"
                  onClick={() => toggleSort('priority')}
                >
                  <span className="flex items-center gap-1">
                    Priority
                    <ArrowUpDown className="w-3 h-3" />
                  </span>
                </th>
                <th className="px-4 py-3 w-10"></th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {pageItems.map((item, i) => {
                  const globalIdx = page * perPage + i;
                  return (
                    <motion.tr
                      key={item.loc}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: i * 0.02 }}
                      className="border-b border-border/50 hover:bg-bg-elevated/30 transition-colors group"
                    >
                      <td className="px-4 py-2.5 text-[10px] font-mono text-text-muted">
                        {globalIdx + 1}
                      </td>
                      <td className="px-4 py-2.5">
                        <a
                          href={item.loc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-primary hover:underline flex items-center gap-1 break-all"
                        >
                          <FileText className="w-3 h-3 flex-shrink-0 text-text-muted" />
                          <span className="truncate max-w-[400px]">
                            {item.loc}
                          </span>
                          <ExternalLink className="w-3 h-3 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </td>
                      <td className="px-4 py-2.5 hidden md:table-cell">
                        {item.lastmod ? (
                          <span className="text-[11px] font-mono text-text-dim flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {item.lastmod.split('T')[0]}
                          </span>
                        ) : (
                          <span className="text-[11px] text-text-muted">—</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 hidden lg:table-cell">
                        <span className="text-[11px] font-mono text-text-dim">
                          {item.changefreq || '—'}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 hidden lg:table-cell">
                        {item.priority ? (
                          <span
                            className={`text-[11px] font-mono font-semibold ${
                              parseFloat(item.priority) >= 0.8
                                ? 'text-success'
                                : parseFloat(item.priority) >= 0.5
                                ? 'text-accent'
                                : 'text-text-dim'
                            }`}
                          >
                            {item.priority}
                          </span>
                        ) : (
                          <span className="text-[11px] text-text-muted">—</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        <button
                          onClick={() => copyUrl(item.loc, globalIdx)}
                          className="p-1 rounded hover:bg-bg-elevated transition-colors"
                          title="Copy URL"
                        >
                          {copiedIdx === globalIdx ? (
                            <Check className="w-3.5 h-3.5 text-success" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-text-muted" />
                          )}
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="text-xs font-mono text-text-dim hover:text-text disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              ← Previous
            </button>
            <span className="text-[10px] font-mono text-text-muted">
              Page {page + 1} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="text-xs font-mono text-text-dim hover:text-text disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
