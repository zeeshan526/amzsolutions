import type { MetadataRoute } from "next";

import { SITE_URL } from "./_lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // The line card PDF is served from /api, so that one route stays crawlable.
    rules: { userAgent: "*", allow: ["/", "/api/line-card/"], disallow: ["/admin", "/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
