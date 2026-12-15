"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { MANUFACTURERS, manufacturerWebsite, monogram } from "../_lib/manufacturers";

/* Homepage "Our Line Card" ticker: every manufacturer we represent, A to Z, as line-card
   cards that step along one at a time and loop. Three show on desktop, two on tablets, one
   on phones (--per in globals.css). It pauses while hovered or focused, when off-screen or
   the tab is hidden, and doesn't auto-advance for reduced motion; arrows and swipe step it
   by hand. The loop is seamless: the first three cards are repeated at the end, and on
   reaching them the track jumps back to the start without animating. Styles: .amz-lt
   (ticker) and .amz-lc__* (cards). */

const STEP_MS = 3500;
const CLONES = 3;
const COUNT = MANUFACTURERS.length;
const ITEMS = [...MANUFACTURERS, ...MANUFACTURERS.slice(0, CLONES)];

function Card({ index }: { index: number }) {
  const m = ITEMS[index];
  const site = manufacturerWebsite(m.name);
  const range = m.categorySlug ? `/products-by-system-type?category=${m.categorySlug}` : "/manufacturers";
  return (
    <article className="amz-lc__card amz-quick">
      <div className="amz-lc__top">
        <div className="amz-lc__logo">
          {m.logo ? (
            <Image src={m.logo} alt={`${m.name} logo`} width={400} height={120} />
          ) : (
            <span className="amz-lt__mono" aria-hidden="true">{monogram(m.name)}</span>
          )}
        </div>
        {site && (
          <a className="amz-lc__site" href={site} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} website (opens in a new tab)`} title="Website">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
        )}
      </div>
      <h3 className="amz-lc__name">{m.name}</h3>
      <ul className="amz-lc__cats" aria-label="Equipment type">
        <li>{m.category}</li>
      </ul>
      <Link className="amz-lc__range" href={range} aria-label={`${m.name} product range`}>
        <span>Product Range</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </Link>
    </article>
  );
}

export default function LineCardTicker() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const indexRef = useRef(0);
  useEffect(() => { indexRef.current = index; }, [index]);

  const next = useCallback(() => {
    if (indexRef.current < COUNT) {
      setAnimate(true);
      setIndex((i) => i + 1);
      return;
    }
    // Still sitting on the clones (the snap back hasn't run yet): snap to the real first
    // card now, then animate on to the second.
    setAnimate(false);
    setIndex(0);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setAnimate(true);
      setIndex(1);
    }));
  }, []);

  const prev = useCallback(() => {
    if (indexRef.current > 0) {
      setAnimate(true);
      setIndex((i) => i - 1);
      return;
    }
    // At the start: jump (unanimated) to the identical clone position at the end, then
    // animate back one card on the next frame.
    setAnimate(false);
    setIndex(COUNT);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setAnimate(true);
      setIndex(COUNT - 1);
    }));
  }, []);

  // After sliding onto the clones, snap back to the real first card without animating.
  const onTransitionEnd = () => {
    if (index === COUNT) {
      setAnimate(false);
      setIndex(0);
    }
  };

  // Only run the timer while the ticker is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !onScreen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") next();
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [paused, onScreen, next]);

  const shown = (index % COUNT) + 1;

  return (
    <div
      ref={rootRef}
      className="amz-lt"
      role="region"
      aria-roledescription="carousel"
      aria-label="Manufacturers we represent, A to Z"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false); }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        touchX.current = null;
        if (start !== null) {
          const dx = e.changedTouches[0].clientX - start;
          if (dx < -40) next();
          else if (dx > 40) prev();
        }
        setPaused(false);
      }}
    >
      <div className="amz-lt__view">
        <div
          className="amz-lt__track"
          style={{ ["--i" as string]: index, transition: animate ? undefined : "none" }}
          onTransitionEnd={onTransitionEnd}
        >
          {ITEMS.map((m, i) => (
            <div key={`${m.name}-${i}`} className="amz-lt__slide" inert={i >= COUNT || undefined} aria-hidden={i >= COUNT || undefined}>
              <Card index={i} />
            </div>
          ))}
        </div>
      </div>

      <div className="amz-lt__controls">
        <button type="button" className="amz-lt__btn" onClick={prev} aria-label="Previous manufacturer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
        </button>
        <p className="amz-lt__count" aria-live="off">
          <span>{String(shown).padStart(2, "0")}</span> / {COUNT}
        </p>
        <button type="button" className="amz-lt__btn" onClick={next} aria-label="Next manufacturer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
