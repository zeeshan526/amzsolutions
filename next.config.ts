import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* next/image serves resized WebP at quality 90 rather than the default 75, so photos
     and logos stay as sharp as the originals while still shrinking in file size. Any
     quality prop is coerced to this. */
  images: { qualities: [90], formats: ["image/webp"] },
  /* Pages from the old website that moved, so saved links and search results still work. */
  async redirects() {
    return [
      { source: "/markets-served", destination: "/#verticals", permanent: true },
      { source: "/amz-specifier", destination: "/#engineers", permanent: true },
      { source: "/utility-incentive-management50f1637a", destination: "/utility-incentive-management", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/amz-line-card.pdf",
        headers: [{ key: "Content-Disposition", value: 'inline; filename="AMZ-Line-Card.pdf"' }],
      },
    ];
  },
};

export default nextConfig;
