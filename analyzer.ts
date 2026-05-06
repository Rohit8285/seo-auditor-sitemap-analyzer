import type { AuditResult, SEOMetadata, SitemapUrl } from '../types';

const CORS_PROXIES = [
  'https://api.allorigins.win/raw?url=',
  'https://corsproxy.io/?',
];

async function fetchWithProxy(url: string): Promise<Response> {
  // Try direct first
  try {
    const res = await fetch(url, { mode: 'cors', signal: AbortSignal.timeout(8000) });
    if (res.ok) return res;
  } catch {}

  // Try proxies
  for (const proxy of CORS_PROXIES) {
    try {
      const res = await fetch(proxy + encodeURIComponent(url), {
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) return res;
    } catch {}
  }

  throw new Error(`Failed to fetch ${url} through any proxy`);
}

function normalizeUrl(input: string): string {
  let url = input.trim();
  if (!url.match(/^https?:\/\//i)) {
    url = 'https://' + url;
  }
  // Remove trailing slash
  return url.replace(/\/+$/, '');
}

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function parseSEOMetadata(html: string, baseUrl: string): SEOMetadata {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  const getMeta = (name: string): string => {
    const el =
      doc.querySelector(`meta[name="${name}"]`) ||
      doc.querySelector(`meta[property="${name}"]`);
    return el?.getAttribute('content') || '';
  };

  const domain = extractDomain(baseUrl);
  const allLinks = Array.from(doc.querySelectorAll('a[href]'));
  const allImages = Array.from(doc.querySelectorAll('img'));

  const externalLinks = allLinks.filter((a) => {
    const href = a.getAttribute('href') || '';
    try {
      if (href.startsWith('http')) {
        return !new URL(href).hostname.includes(domain);
      }
      return false;
    } catch {
      return false;
    }
  }).length;

  return {
    title: doc.querySelector('title')?.textContent || '',
    description: getMeta('description'),
    keywords: getMeta('keywords'),
    canonical:
      doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
    ogTitle: getMeta('og:title'),
    ogDescription: getMeta('og:description'),
    ogImage: getMeta('og:image'),
    robots: getMeta('robots'),
    viewport: getMeta('viewport'),
    charset:
      doc.querySelector('meta[charset]')?.getAttribute('charset') ||
      doc
        .querySelector('meta[http-equiv="Content-Type"]')
        ?.getAttribute('content') ||
      '',
    language: doc.documentElement?.getAttribute('lang') || '',
    generator: getMeta('generator'),
    h1Count: doc.querySelectorAll('h1').length,
    h2Count: doc.querySelectorAll('h2').length,
    h3Count: doc.querySelectorAll('h3').length,
    imgWithoutAlt: allImages.filter(
      (img) => !img.getAttribute('alt') || img.getAttribute('alt')?.trim() === ''
    ).length,
    totalImages: allImages.length,
    totalLinks: allLinks.length,
    externalLinks,
    internalLinks: allLinks.length - externalLinks,
  };
}

function parseSitemapXml(xml: string): SitemapUrl[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, 'text/xml');
  const urls: SitemapUrl[] = [];

  // Check for sitemap index
  const sitemapTags = doc.querySelectorAll('sitemap > loc');
  if (sitemapTags.length > 0) {
    // It's a sitemap index — return the sub-sitemap URLs as entries
    sitemapTags.forEach((loc) => {
      urls.push({
        loc: loc.textContent || '',
        lastmod:
          loc.parentElement?.querySelector('lastmod')?.textContent || undefined,
      });
    });
    return urls;
  }

  // Regular sitemap
  const urlTags = doc.querySelectorAll('url');
  urlTags.forEach((urlTag) => {
    const loc = urlTag.querySelector('loc')?.textContent || '';
    if (loc) {
      urls.push({
        loc,
        lastmod: urlTag.querySelector('lastmod')?.textContent || undefined,
        changefreq:
          urlTag.querySelector('changefreq')?.textContent || undefined,
        priority: urlTag.querySelector('priority')?.textContent || undefined,
      });
    }
  });

  return urls;
}

export async function analyzeWebsite(
  rawUrl: string,
  onPhase: (phase: string) => void
): Promise<AuditResult> {
  const url = normalizeUrl(rawUrl);
  const startTime = performance.now();

  // 1. Check HTTP status
  onPhase('checking-status');
  let statusCode = 0;
  let statusText = '';
  let isLive = false;
  let sslValid = url.startsWith('https');
  const redirectChain: string[] = [];

  try {
    const res = await fetchWithProxy(url);
    statusCode = res.status || 200;
    statusText = res.statusText || 'OK';
    isLive = statusCode >= 200 && statusCode < 400;
  } catch (err: any) {
    statusCode = 0;
    statusText = err.message || 'Connection Failed';
    isLive = false;
  }

  const responseTime = Math.round(performance.now() - startTime);

  // 2. Fetch page HTML
  onPhase('fetching-page');
  let html = '';
  try {
    const res = await fetchWithProxy(url);
    html = await res.text();
    if (statusCode === 0) {
      statusCode = 200;
      statusText = 'OK';
      isLive = true;
    }
  } catch {}

  // 3. Analyze SEO
  onPhase('analyzing-seo');
  const seoMetadata = html
    ? parseSEOMetadata(html, url)
    : ({
        title: '',
        description: '',
        keywords: '',
        canonical: '',
        ogTitle: '',
        ogDescription: '',
        ogImage: '',
        robots: '',
        viewport: '',
        charset: '',
        language: '',
        generator: '',
        h1Count: 0,
        h2Count: 0,
        h3Count: 0,
        imgWithoutAlt: 0,
        totalImages: 0,
        totalLinks: 0,
        externalLinks: 0,
        internalLinks: 0,
      } as SEOMetadata);

  // 4. Find sitemap
  onPhase('finding-sitemap');
  let sitemapFound = false;
  let sitemapUrl = '';
  let sitemapUrls: SitemapUrl[] = [];

  // Try common sitemap locations
  const sitemapCandidates = [
    url + '/sitemap.xml',
    url + '/sitemap_index.xml',
    url + '/sitemap/',
    url + '/wp-sitemap.xml',
    url + '/sitemap1.xml',
  ];

  // Also check robots.txt for sitemap
  try {
    const robotsRes = await fetchWithProxy(url + '/robots.txt');
    const robotsTxt = await robotsRes.text();
    const sitemapMatch = robotsTxt.match(/Sitemap:\s*(.+)/i);
    if (sitemapMatch) {
      const robotsSitemap = sitemapMatch[1].trim();
      if (!sitemapCandidates.includes(robotsSitemap)) {
        sitemapCandidates.unshift(robotsSitemap);
      }
    }
  } catch {}

  onPhase('parsing-sitemap');
  for (const candidate of sitemapCandidates) {
    try {
      const res = await fetchWithProxy(candidate);
      const text = await res.text();
      if (text.includes('<urlset') || text.includes('<sitemapindex')) {
        sitemapFound = true;
        sitemapUrl = candidate;
        sitemapUrls = parseSitemapXml(text);
        break;
      }
    } catch {}
  }

  onPhase('complete');

  return {
    url,
    statusCode,
    statusText,
    responseTime,
    isLive,
    sitemapFound,
    sitemapUrl,
    sitemapUrls,
    seoMetadata,
    sslValid,
    redirectChain,
    timestamp: new Date().toISOString(),
  };
}
