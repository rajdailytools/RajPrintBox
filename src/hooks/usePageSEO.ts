import { useEffect } from 'react';
import { SITE_CONFIG, buildCanonicalUrl } from '../config/site';

interface PageSEOOptions {
  title: string;
  description: string;
  path: string;
  schemas?: Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function usePageSEO({ title, description, path, schemas = [] }: PageSEOOptions) {
  useEffect(() => {
    const canonical = buildCanonicalUrl(path);
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertCanonical(canonical);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SITE_CONFIG.name);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    // Replace dynamic route JSON-LD scripts
    const existing = document.head.querySelectorAll('script[data-route-jsonld="true"]');
    existing.forEach((node) => node.remove());

    const created: HTMLScriptElement[] = [];
    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-route-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
      created.push(script);
    });

    return () => {
      created.forEach((node) => node.remove());
    };
  }, [title, description, path, JSON.stringify(schemas)]);
}
