"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { AMZ_CONTACT_HREF, AMZ_NAV_LINKS } from "../_lib/nav";

/* Shared chrome for every page: the fixed header, the mobile slide-over menu, and the
   accessibility skip link. Extracted
   from the homepage so the same nav, and the same condense-on-scroll behaviour,
   works identically on the service pages that link off it. */

export default function SiteHeader() {
  const [open, setOpen] = useState(false); // mobile menu
  const [stuck, setStuck] = useState(false); // header scrolled state
  const [onDark, setOnDark] = useState(false); // condensed bar is over a dark section
  const headerRef = useRef<HTMLElement | null>(null);

  // Header scroll state: read-driven, not event-latched.
  useEffect(() => {
    const sync = () => {
      const el = document.scrollingElement || document.documentElement;
      const y = el.scrollTop || window.scrollY || document.body.scrollTop || 0;
      setStuck(y > 80);
      setOnDark(y > 80 && isDarkBehind(headerRef.current));
    };
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    const poll = setInterval(sync, 200);
    sync();
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      clearInterval(poll);
    };
  }, []);

  return (
    <>
      <a
        href="#main"
        style={{
          position: "absolute",
          left: -9999,
          top: 16,
          zIndex: 700,
          background: "#1462A7",
          color: "#FFFFFF",
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: 16,
          padding: "0 20px",
          height: 44,
          display: "inline-flex",
          alignItems: "center",
          borderRadius: 4,
          textDecoration: "none",
        }}
      >
        Skip to Main Content
      </a>

      {/* Header */}
      <header ref={headerRef} className={`amz-hdr${stuck ? " amz-stuck" : ""}${onDark ? " amz-on-dark" : ""}`} style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, padding: 0, pointerEvents: "none" }}>
        <div
          className="amz-bar"
          style={{
            pointerEvents: "auto",
            maxWidth: "100%",
            margin: "0 auto",
            background: "transparent",
            border: "1px solid transparent",
            borderRadius: 0,
            boxShadow: "none",
            minHeight: 76,
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "10px clamp(14px,1.8vw,24px)",
          }}
        >
          {/* Two lockups, one visible at a time. Over the hero the bar is transparent, so the
              all-white logo carries it alone. Once the header condenses onto its white pill the
              white artwork would vanish, so the full-colour logo takes over and the name sits
              beside it, "AMZ" stacked over "Energy Systems". */}
          <Link href="/" aria-label="AMZ Energy Systems | home" style={{ flex: "none", display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <span className="amz-logo-slot">
              <Image className="amz-logo-hero" src="/images/logo/amz-logo-white.png" alt="" width={471} height={574} loading="eager" />
              <Image className="amz-logo-stuck" src="/images/logo/amz-logo.png" alt="" width={471} height={574} loading="eager" />
            </span>
            <span className="amz-logo-t amz-logo-words" style={{ flexDirection: "column", justifyContent: "center", gap: 2, color: "#FFFFFF" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, lineHeight: 1, letterSpacing: "-.01em" }}>AMZ</span>
              <span style={{ fontFamily: "var(--font-display)", fontStretch: "75%", fontWeight: 700, fontSize: 10, lineHeight: 1, letterSpacing: ".13em", textTransform: "uppercase" }}>
                Energy Systems
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="amz-w" style={{ flex: "1 1 auto", minWidth: 0, display: "flex", justifyContent: "center" }}>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", alignItems: "center", gap: "clamp(14px,1.6vw,28px)" }}>
              {AMZ_NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="amz-nav-a" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, textDecoration: "none", whiteSpace: "nowrap", color: "#FFFFFF" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="amz-w" style={{ flex: "none", display: "flex", alignItems: "center", gap: 18 }}>
            <Link
              href={AMZ_CONTACT_HREF}
              className="amz-btn-accent amz-btn-blue"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                height: 46,
                padding: "0 24px",
                borderRadius: 999,
                background: "#0F77B7",
                color: "#FFFFFF",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 16,
                letterSpacing: ".01em",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              Contact Us
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </Link>
          </div>

          <div className="amz-n" style={{ flex: "1 1 auto" }} />
          <Link
            href={AMZ_CONTACT_HREF}
            className="amz-n amz-btn-accent amz-btn-blue"
            style={{
              flex: "none",
              display: "inline-flex",
              alignItems: "center",
              height: 44,
              padding: "0 20px",
              borderRadius: 999,
              background: "#0F77B7",
              color: "#FFFFFF",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 15,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Contact Us
          </Link>
          <button
            type="button"
            className="amz-n amz-burger"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            style={{
              flex: "none",
              width: 44,
              height: 44,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,.18)",
              border: 0,
              borderRadius: 999,
              cursor: "pointer",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 400, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "20px clamp(16px,3vw,32px)", overflowY: "auto", overscrollBehavior: "contain" }}>
          <div onClick={() => setOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(10,16,23,.72)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }} />
          <nav
            aria-label="Menu"
            style={{
              position: "relative",
              flex: "none",
              width: "min(560px,100%)",
              maxHeight: "calc(100dvh - 40px)",
              display: "flex",
              flexDirection: "column",
              background: "#191C1F",
              borderRadius: 28,
              boxShadow: "0 8px 16px rgba(25,28,31,.18),0 24px 56px rgba(25,28,31,.30)",
              overflow: "hidden",
            }}
          >
            <div style={{ flex: "none", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <Image src="/images/logo/amz-mark-small.png" alt="" width={298} height={278} style={{ display: "block", height: 30, width: "auto" }} />
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 21, letterSpacing: "-.01em", color: "#FFFFFF" }}>AMZ</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                style={{ width: 44, height: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "transparent", border: "1px solid rgba(255,255,255,.24)", borderRadius: 999, cursor: "pointer" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true">
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: "12px 0", flex: "1 1 auto", minHeight: 0, overflowY: "auto", overscrollBehavior: "contain" }}>
              {AMZ_NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="amz-mobile-item"
                    style={{ display: "flex", alignItems: "center", minHeight: 56, padding: "0 24px", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "#FFFFFF", textDecoration: "none" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div style={{ flex: "none", padding: "20px 24px 28px", borderTop: "1px solid rgba(255,255,255,.12)", display: "flex", flexDirection: "column", gap: 12 }}>
              <Link
                href={AMZ_CONTACT_HREF}
                onClick={() => setOpen(false)}
                className="amz-btn-accent amz-btn-blue"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 52, borderRadius: 999, background: "#0F77B7", color: "#FFFFFF", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, textDecoration: "none" }}
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

/* Whether the page behind the condensed bar is dark, so its links and logo can switch to
   white. Reads the first element under the bar's centre (ignoring the header itself) and
   walks up to the nearest opaque background. A section can override the guess with
   data-header-tone="light" or "dark"; "media" (the video hero) samples the brightness of
   the frame actually showing behind the bar instead. */
function isDarkBehind(header: HTMLElement | null) {
  const bar = header?.querySelector<HTMLElement>(".amz-bar");
  if (!header || !bar) return false;
  const r = bar.getBoundingClientRect();
  const under = document.elementsFromPoint(window.innerWidth / 2, r.top + r.height / 2).find((el) => !header.contains(el));
  for (let node: Element | null = under ?? null; node; node = node.parentElement) {
    const tone = node.getAttribute("data-header-tone");
    if (tone === "media") return mediaIsDark(node, r);
    if (tone) return tone === "dark";
    const m = getComputedStyle(node).backgroundColor.match(/[\d.]+/g);
    if (!m) continue;
    const [red, green, blue, alpha = 1] = m.map(Number);
    if (alpha < 0.5) continue;
    return luminance(red, green, blue) < 0.45;
  }
  return false;
}

const luminance = (r: number, g: number, b: number) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
let sampler: CanvasRenderingContext2D | null = null;

/* Average brightness of the hero video (or the poster still showing before it loads) in
   the strip behind the bar. The media is drawn onto a tiny canvas with the same
   object-fit: cover crop it has on screen. Overcast and dusk skies count as dark (0.75)
   so white links are the default and dark ones only return over genuinely bright sky. */
function mediaIsDark(section: Element, bar: DOMRect) {
  const video = section.querySelector("video");
  const poster = Array.from(section.querySelectorAll<HTMLImageElement>("img.amz-hero-poster")).find((img) => Number(getComputedStyle(img).opacity) > 0.5);
  const media: HTMLVideoElement | HTMLImageElement | undefined =
    video && video.readyState >= 2 && Number(getComputedStyle(video).opacity) > 0.5 ? video : poster;
  if (!media) return true;
  const box = media.getBoundingClientRect();
  const mw = media instanceof HTMLVideoElement ? media.videoWidth : media.naturalWidth;
  const mh = media instanceof HTMLVideoElement ? media.videoHeight : media.naturalHeight;
  if (!mw || !mh || !box.width || !box.height) return true;
  const scale = Math.max(box.width / mw, box.height / mh);
  const ox = (box.width - mw * scale) / 2;
  const oy = (box.height - mh * scale) / 2;
  const sx = (bar.left - box.left - ox) / scale;
  const sy = (bar.top - box.top - oy) / scale;
  try {
    sampler ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!sampler) return true;
    sampler.canvas.width = 24;
    sampler.canvas.height = 4;
    sampler.drawImage(media, sx, sy, bar.width / scale, bar.height / scale, 0, 0, 24, 4);
    const px = sampler.getImageData(0, 0, 24, 4).data;
    let sum = 0;
    for (let i = 0; i < px.length; i += 4) sum += luminance(px[i], px[i + 1], px[i + 2]);
    return sum / (px.length / 4) < 0.75;
  } catch {
    return true;
  }
}
