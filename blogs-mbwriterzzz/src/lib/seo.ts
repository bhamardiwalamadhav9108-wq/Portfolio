import { siteConfig } from '../data/siteConfig';

export interface SeoPayload {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  image?: string | null;
  publishedAt?: string | null;
  updatedAt?: string | null;
  schemas?: Record<string, unknown>[];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applySeo(payload: SeoPayload) {
  const fullUrl = `${siteConfig.siteUrl}${payload.canonicalPath.startsWith('/') ? payload.canonicalPath : '/' + payload.canonicalPath}`;
  const ogImage = payload.image
    ? payload.image.startsWith('http')
      ? payload.image
      : `${siteConfig.siteUrl}${payload.image}`
    : `${siteConfig.siteUrl}/og-image.png`;

  document.title = payload.title;
  setMetaTag('name', 'description', payload.description);
  setMetaTag('property', 'og:title', payload.title);
  setMetaTag('property', 'og:description', payload.description);
  setMetaTag('property', 'og:type', payload.ogType || 'website');
  setMetaTag('property', 'og:url', fullUrl);
  setMetaTag('property', 'og:image', ogImage);
  setMetaTag('name', 'twitter:title', payload.title);
  setMetaTag('name', 'twitter:description', payload.description);
  setMetaTag('name', 'twitter:image', ogImage);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);

  // Replace managed JSON-LD scripts cleanly
  document.querySelectorAll('script[data-mb-seo="jsonld"]').forEach((n) => n.remove());
  for (const schema of payload.schemas || []) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-mb-seo', 'jsonld');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

export function buildBlogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: siteConfig.name,
    description: siteConfig.description,
    url: `${siteConfig.siteUrl}/`,
    author: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: siteConfig.portfolioUrl,
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}
