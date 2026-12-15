import { LINE_CARD_HREF } from "./lineCard";

export type HeroOverlay = {
  start: number; end: number; eyebrow: string; heading: string; body: string;
  align: "left" | "center"; poster: string;
  ctas: { label: string; href: string; variant: "primary" | "text" }[];
};

// Load only the appropriate encode: 1080p desktop, 720p at widths up to 768px.
export const HERO_VIDEO = { desktop: "/hero/amz-hero-v3-1080.mp4", mobile: "/hero/amz-hero-v3-720.mp4" };
export const HERO_HEIGHT = "1000vh";
export const HERO_FADE = 0.02;
/* Scroll progress -> video seconds. The slow stretches hold the camera on each scene while
   its copy is up: skyline 0-4.0s (flying into the brick building), chiller 5.0-7.5s, air
   handler 9.0-12.5s, data center rooftop 14.0-17.5s, door 18.5-19.5s and hall 20.0-23.5s,
   cooling tower 24.5-26.7s. */
export const TIMELINE: readonly (readonly [number, number])[] = [
  [0, 0], [0.05, 0.3], [0.14, 2.0], [0.23, 4.2], [0.31, 5.2],
  [0.41, 6.6], [0.48, 10.4], [0.58, 11.8], [0.65, 14.4],
  [0.72, 16.0], [0.78, 21.0], [0.86, 22.8], [0.92, 25.6], [1, 26.65],
];
export function progressToTime(progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < TIMELINE.length - 1; i++) {
    const [p0, t0] = TIMELINE[i];
    const [p1, t1] = TIMELINE[i + 1];
    if (p <= p1) return t0 + (t1 - t0) * ((p - p0) / (p1 - p0));
  }
  return TIMELINE[TIMELINE.length - 1][1];
}
export const HERO_OVERLAYS: HeroOverlay[] = [
  {
    start: 0, end: 0.05, align: "center", poster: "/hero/v3-poster-01-skyline.jpg",
    eyebrow: "", heading: "Making Buildings and Communities Better",
    body: "High-efficiency HVAC solutions that reduce the carbon footprint of the built environment across Eastern Pennsylvania, South Jersey, and Delaware.",
    ctas: [{ label: "Explore Our Solutions", href: "/technologies-services", variant: "primary" }],
  },
  {
    start: 0.31, end: 0.41, align: "center", poster: "/hero/v3-poster-02-chiller.jpg",
    eyebrow: "HIGH-RISE COMMERCIAL OFFICES", heading: "Chiller Plants",
    body: "High-efficiency chilled water plants for commercial office towers, selected for part-load efficiency, reliability and a long service life.",
    ctas: [{ label: "View Chiller Solutions", href: "/technologies-services#chillers", variant: "primary" }],
  },
  {
    start: 0.48, end: 0.58, align: "center", poster: "/hero/v3-poster-03-air-handler.jpg",
    eyebrow: "HEALTHCARE", heading: "Custom Air Handlers",
    body: "We design and support air handling unit installations, from catalogue to fully custom, to deliver consistent airflow, comfort, and indoor air quality.",
    ctas: [{ label: "Explore Air Handling", href: "/technologies-services#air-handling", variant: "primary" }],
  },
  {
    start: 0.65, end: 0.86, align: "center", poster: "/hero/v3-poster-04-datacenter.jpg",
    eyebrow: "DATA CENTERS", heading: "Mission-Critical Cooling",
    body: "A wide range of solutions for mission-critical and hyperscale cooling, built to reduce energy use and achieve the lowest power usage effectiveness (PUE).",
    ctas: [{ label: "View Data Center Solutions", href: "/#verticals", variant: "primary" }],
  },
  {
    start: 0.92, end: 1, align: "center", poster: "/hero/v3-poster-05-cooling-tower.jpg",
    eyebrow: "EDUCATION", heading: "Cooling Towers",
    body: "Efficient, reliable cooling towers, with installation services and utility incentive support that help schools invest in energy-saving upgrades.",
    ctas: [{ label: "Contact Us", href: "/contact", variant: "primary" }, { label: "View Line Card", href: LINE_CARD_HREF, variant: "text" }],
  },
];
