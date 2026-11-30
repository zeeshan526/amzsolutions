"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/* One collage tile that crossfades through a set of photos. It advances every few seconds,
   pauses while hovered or focused, and stays still for visitors who prefer reduced motion.
   Dots jump to any photo. Styles live under .amz-slides in globals.css. */

export type Slide = { src: string; alt: string; caption: string };

const INTERVAL_MS = 4500;

export default function CollageSlideshow({ slides, label, sizes, preload = false }: { slides: Slide[]; label: string; sizes: string; preload?: boolean }) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false); // hover or keyboard focus inside the tile
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const running = !held && !reduced && slides.length > 1;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [running, slides.length]);

  return (
    <figure
      className="amz-slides"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
    >
      {slides.map((s, i) => (
        <div key={s.src} className={`amz-slides__item${i === index ? " is-active" : ""}`} aria-hidden={i !== index}>
          <Image src={s.src} alt={s.alt} fill sizes={sizes} preload={preload && i === 0} />
        </div>
      ))}
      <figcaption aria-live={running ? "off" : "polite"}>{slides[index].caption}</figcaption>
      {slides.length > 1 && (
        <div className="amz-slides__controls">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className={`amz-slides__dot${i === index ? " is-active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1} of ${slides.length}: ${s.caption}`}
              aria-current={i === index ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </figure>
  );
}
