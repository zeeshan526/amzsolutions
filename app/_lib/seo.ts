import type { Metadata } from "next";

import { AMZ_COMPANY } from "./contact";

/* The production domain. Canonical URLs, the sitemap and social previews all point here,
   so copies served from the Vercel address are treated as duplicates of this one. */
export const SITE_URL = "https://www.amzenergysystems.com";

export const OG_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: `${AMZ_COMPANY}, commercial HVAC solutions` };

/* Per-page metadata: title, description, canonical URL and matching Open Graph / Twitter
   cards. Next replaces (rather than merges) a parent's openGraph object, so every page
   builds its own here instead of relying on the root layout's. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: AMZ_COMPANY, locale: "en_US", type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

/* Structured data for the business itself, rendered once in the root layout. No phone
   number, matching the site: AMZ takes website enquiries through the contact form. */
export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  "@id": `${SITE_URL}/#business`,
  name: AMZ_COMPANY,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo/amz-logo.png`,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  description:
    "Commercial HVAC equipment, installation and utility incentive management for engineers, building owners and contractors across Eastern Pennsylvania, South Jersey, and Delaware.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "100 W Oxford Street, Suite W1200",
    addressLocality: "Philadelphia",
    addressRegion: "PA",
    postalCode: "19122",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "State", name: "Pennsylvania" },
    { "@type": "State", name: "New Jersey" },
    { "@type": "State", name: "Delaware" },
  ],
};

/* JSON-LD goes into a <script> via dangerouslySetInnerHTML; escaping "<" keeps a stray
   "</script>" in any string from closing the tag early. */
export function jsonLdHtml(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
