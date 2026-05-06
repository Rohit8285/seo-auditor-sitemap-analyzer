export interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: string;
  viewport: string;
  charset: string;
  language: string;
  generator: string;
  h1Count: number;
  h2Count: number;
  h3Count: number;
  imgWithoutAlt: number;
  totalImages: number;
  totalLinks: number;
  externalLinks: number;
  internalLinks: number;
}

export interface AuditResult {
  url: string;
  statusCode: number;
  statusText: string;
  responseTime: number;
  isLive: boolean;
  sitemapFound: boolean;
  sitemapUrl: string;
  sitemapUrls: SitemapUrl[];
  seoMetadata: SEOMetadata;
  sslValid: boolean;
  redirectChain: string[];
  timestamp: string;
}

export type AnalysisPhase =
  | 'idle'
  | 'checking-status'
  | 'fetching-page'
  | 'analyzing-seo'
  | 'finding-sitemap'
  | 'parsing-sitemap'
  | 'complete'
  | 'error';
