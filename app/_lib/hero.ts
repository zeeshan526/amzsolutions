import { LINE_CARD_HREF } from "./lineCard";

export type HeroOverlay = {
  start: number; end: number; eyebrow: string; heading: string; body: string;
  align: "left" | "center"; poster: string;
  ctas: { label: string; href: string; variant: "primary" | "text" }[];
};

// Load only the appropriate encode: 1080p desktop, 720p at widths up to 768px.
export const HERO_VIDEO = { desktop: "/hero/amz-hero-v2-1080.mp4", mobile: "/hero/amz-hero-v2-720.mp4" };
export const HERO_HEIGHT = "1000vh";
export const HERO_FADE = 0.02;
/* Scroll progress -> video seconds. The flat stretches hold the camera on each scene while
   its copy is up: skyline 0-2.6s, chiller 2.6-7.4s, air handler 7.7-12.3s, data center
   rooftop 12.6-17.3s and hall 17.5-22.5s, cooling tower 22.6-25.8s. */
export const TIMELINE: readonly (readonly [number, number])[] = [
  [0, 0], [0.05, 0.3], [0.14, 1.6], [0.23, 2.8], [0.31, 3.8],
  [0.41, 5.2], [0.48, 9.2], [0.58, 10.6], [0.65, 13.6],
  [0.72, 15.4], [0.78, 18.4], [0.86, 20.6], [0.92, 24.2], [1, 25.75],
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
    start: 0, end: 0.05, align: "center", poster: "/hero/v2-poster-01-skyline.jpg",
    eyebrow: "COMMERCIAL MECHANICAL SYSTEMS", heading: "Making Buildings and Communities Better",
    body: "High-efficiency HVAC solutions that reduce the carbon footprint of the built environment across Eastern Pennsylvania, South Jersey, and Delaware.",
    ctas: [{ label: "Explore Our Solutions", href: "/technologies-services", variant: "primary" }],
  },
  {
    start: 0.31, end: 0.41, align: "left", poster: "/hero/v2-poster-02-chiller.jpg",
    eyebrow: "HIGH-RISE COMMERCIAL OFFICES", heading: "Chiller Plants",
    body: "High-efficiency chilled water plants for commercial office towers, selected for part-load efficiency, reliability and a long service life.",
    ctas: [{ label: "View Chiller Solutions", href: "/technologies-services#chillers", variant: "primary" }],
  },
  {
    start: 0.48, end: 0.58, align: "left", poster: "/hero/v2-poster-03-air-handler.jpg",
    eyebrow: "HEALTHCARE", heading: "Custom Air Handlers",
    body: "We design and support air handling unit installations, from catalogue to fully custom, to deliver consistent airflow, comfort, and indoor air quality.",
    ctas: [{ label: "Explore Air Handling", href: "/technologies-services#air-handling", variant: "primary" }],
  },
  {
    start: 0.65, end: 0.86, align: "left", poster: "/hero/v2-poster-04-datacenter.jpg",
    eyebrow: "DATA CENTERS", heading: "Mission-Critical Cooling",
    body: "A wide range of solutions for mission-critical and hyperscale cooling, built to reduce energy use and achieve the lowest power usage effectiveness (PUE).",
    ctas: [{ label: "View Data Center Solutions", href: "/#verticals", variant: "primary" }],
  },
  {
    start: 0.92, end: 1, align: "left", poster: "/hero/v2-poster-05-cooling-tower.jpg",
    eyebrow: "EDUCATION", heading: "Cooling Towers",
    body: "Efficient, reliable cooling towers, with installation services and utility incentive support that help schools invest in energy-saving upgrades.",
    ctas: [{ label: "Contact Us", href: "/contact", variant: "primary" }, { label: "View Line Card", href: LINE_CARD_HREF, variant: "text" }],
  },
];
