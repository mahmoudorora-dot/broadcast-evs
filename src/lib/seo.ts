import { useEffect } from "react";

export const SITE_URL = "https://www.orabi.media";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>;
  alternates?: { lang: string; path: string }[];
}

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    const match = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (match) el.setAttribute(match[1], match[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/** Updates title/meta/OG/canonical/JSON-LD for SPA routes (Insights, articles). */
export function useSeo({ title, description, path, image, type = "website", jsonLd, alternates }: SeoOptions) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    const imageUrl = image ? `${SITE_URL}/${image.replace(/^\/+/, "")}` : `${SITE_URL}/images/hero-background.jpg`;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:type"]', "content", type);
    setMeta('meta[property="og:image"]', "content", imageUrl);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:image"]', "content", imageUrl);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
    document.head.querySelectorAll('link[data-hreflang]').forEach((el) => el.remove());
    (alternates ?? []).forEach((alt) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = alt.lang;
      link.href = `${SITE_URL}${alt.path}`;
      link.dataset.hreflang = "true";
      document.head.appendChild(link);
    });
    let script: HTMLScriptElement | null = null;
    if (jsonLd) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.insightsSeo = "true";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    return () => {
      script?.remove();
    };
  }, [title, description, path, image, type, JSON.stringify(jsonLd ?? null), JSON.stringify(alternates ?? null)]);
}
