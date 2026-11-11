import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* next/image serves resized WebP at quality 90 rather than the default 75, so photos
     and logos stay as sharp as the originals while still shrinking in file size. Any
     quality prop is coerced to this. */
  images: { qualities: [90], formats: ["image/webp"] },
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
