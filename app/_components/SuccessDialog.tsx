"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/* Success pop-up shared by the Contact and COSTARS forms. The page dims and blurs, the card
   pops up, the AMZ logo rises bottom to top while three airflow streaks sweep past, a blue
   badge springs in and draws its tick, then the text and the Done button fade up. Escape,
   the close button, Done or a click on the backdrop closes it; focus is trapped inside while
   open and returns to where it was. Styles live under .amz-ok in globals.css. */

export type SuccessContent = { name: string; eyebrow: string; body: ReactNode };

export default function SuccessDialog({ content, onClose }: { content: SuccessContent | null; onClose: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);
  const [closing, setClosing] = useState(false);

  // Play the short closing animation, then tell the form the dialog is gone.
  const requestClose = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 240);
  }, [onClose]);

  useEffect(() => {
    if (!content) return;
    const back = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const t = window.setTimeout(() => doneRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
      if (e.key !== "Tab" || !cardRef.current) return;
      const btns = cardRef.current.querySelectorAll<HTMLButtonElement>("button");
      const first = btns[0];
      const last = btns[btns.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      back?.focus?.();
    };
  }, [content, requestClose]);

  if (!content) return null;
  const first = content.name.trim().split(/\s+/)[0];

  return createPortal(
    <div className={`amz-ok${closing ? " is-closing" : ""}`} role="dialog" aria-modal="true" aria-labelledby="amz-ok-h" aria-describedby="amz-ok-p">
      <div className="amz-ok__veil" onClick={requestClose} />
      <div className="amz-ok__card" ref={cardRef}>
        <span className="amz-ok__grid" aria-hidden="true" />
        <button className="amz-ok__x" type="button" aria-label="Close" onClick={requestClose}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <div className="amz-ok__stage" aria-hidden="true">
          <svg className="amz-ok__flow" viewBox="0 0 260 120">
            <path d="M-10 40 C 60 20, 120 60, 270 30" />
            <path d="M-10 70 C 70 90, 150 50, 270 75" />
            <path d="M-10 100 C 80 80, 160 110, 270 95" />
          </svg>
          {/* eslint-disable-next-line @next/next/no-img-element -- small decorative logo, animated with clip-path */}
          <img className="amz-ok__logo" src="/images/logo/amz-logo.png" alt="" />
          <span className="amz-ok__shine" />
          <span className="amz-ok__badge">
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M5.5 12.5l4 4L18.5 8" /></svg>
          </span>
        </div>
        <p className="amz-ok__eyebrow">{content.eyebrow}</p>
        <h2 className="amz-ok__h" id="amz-ok-h">{first ? `Thanks, ${first}.` : "Thanks."}</h2>
        <p className="amz-ok__p" id="amz-ok-p">{content.body}</p>
        <button className="amz-ok__btn" type="button" ref={doneRef} onClick={requestClose}>
          Done
          <span aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
        </button>
      </div>
    </div>,
    document.body,
  );
}
