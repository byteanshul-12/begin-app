import type { MetaDescriptor } from "react-router";

export const SITE_NAME = "Begin";
export const DEFAULT_SITE_URL = "https://begin.campus";
export const DEFAULT_DESCRIPTION =
  "Find the people closest to your next breakthrough. Begin helps college students turn campus problems into teams, starting inside your own campus gate.";

interface BuildMetaOptions {
  title: string;
  description?: string;
  path?: string;
  siteUrl?: string;
  ogImagePath?: string;
  noIndex?: boolean;
}

export function buildSeoMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  siteUrl = DEFAULT_SITE_URL,
  ogImagePath = "/og-image.png",
  noIndex = false,
}: BuildMetaOptions): MetaDescriptor[] {
  const normalizedBase = siteUrl.replace(/\/$/, "");
  const canonicalUrl = `${normalizedBase}${path}`;
  const ogImageUrl = `${normalizedBase}${ogImagePath}`;

  const descriptors: MetaDescriptor[] = [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonicalUrl },
    { property: "og:image", content: ogImageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImageUrl },
  ];

  if (noIndex) {
    descriptors.push({ name: "robots", content: "noindex, nofollow" });
  }

  return descriptors;
}

export function buildLandingJsonLd(siteUrl = DEFAULT_SITE_URL) {
  const normalizedBase = siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE_NAME,
        url: normalizedBase,
        logo: `${normalizedBase}/favicon.svg`,
        description: DEFAULT_DESCRIPTION,
      },
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: normalizedBase,
        description: DEFAULT_DESCRIPTION,
      },
    ],
  };
}
