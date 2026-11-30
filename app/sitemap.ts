import type { MetadataRoute } from "next";

import { INDUSTRIES, industryHref } from "./_lib/industries";
import { INSIGHT_ARTICLES } from "./_lib/insights";
import { SITE_URL } from "./_lib/seo";

/* Every public page. Add a route here when a page is added; insight articles and industry
   pages come from their own lists. */
const PAGES = [
  "/",
  "/technologies-services",
  "/products-by-system-type",
  "/manufacturers",
  "/installation-services",
  "/utility-incentive-management",
  "/line-card",
  "/how-we-work",
  "/about",
  "/impact",
  "/costars-program",
  "/insights",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...INDUSTRIES.map((i) => industryHref(i.slug)), ...INSIGHT_ARTICLES.map((a) => `/insights/${a.slug}`)].map((path) => ({
    url: `${SITE_URL}${path}`,
    priority: path === "/" ? 1 : 0.7,
  }));
}
