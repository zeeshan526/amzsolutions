"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/* "Why Mechanical Engineers Choose AMZ": four checks arranged around a hub image. Each
   point is a tab; hovering (with a mouse), clicking or arrowing between them swaps the
   detail text below. Styles live under .amz-why in globals.css. */

const CHECKS = [
  { pos: "top", title: "Assumptions Attached", text: "Every selection arrives with its load basis, part-load curve and sound data. Where we modelled instead of measured, the copy says so." },
  { pos: "left", title: "In the Design Meeting, Not Just the Bid", text: "We sit in the review while the scheme is still moving. If a cheaper line meets your spec, you hear it before submittals, not after." },
  { pos: "right", title: "Schedules That Stay Current", text: "Equipment moves, spec sections don’t. We keep the schedule and the blocks current, so today’s spec still matches what lands on site." },
  { pos: "bottom", title: "One Engineer, Start to Finish", text: "The person who sized it attends start-up and signs the readings: one named contact, no handover to a service desk halfway through the job." },
] as const;

const FLOW_PATHS = [
  "M-20 90 C 300 40, 620 150, 960 90 S 1460 60, 1460 120",
  "M-20 210 C 260 260, 560 170, 900 230 S 1300 280, 1460 200",
  "M-20 360 C 220 330, 380 420, 620 380",
  "M820 380 C 1060 340, 1240 430, 1460 360",
  "M-20 540 C 240 600, 520 500, 840 570 S 1260 620, 1460 540",
  "M-20 690 C 320 650, 640 740, 980 690 S 1360 660, 1460 720",
  "M-20 780 C 360 820, 760 750, 1100 800 S 1400 790, 1460 770",
];
const STREAKS = [
  { delay: "0s", warm: false }, { delay: "-4s", warm: false }, { delay: "-9s", warm: true }, { delay: "-2s", warm: false },
  { delay: "-6s", warm: false }, { delay: "-11s", warm: true }, { delay: "-13s", warm: false },
];

export default function WhyEngineers() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + CHECKS.length) % CHECKS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const point = (i: number) => {
    const c = CHECKS[i];
    return (
      <div key={c.pos} className={`amz-why__point amz-why__point--${c.pos}`}>
        <div className="amz-why__pt">
          <button
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            className="amz-why__btn"
            role="tab"
            id={`amz-why-t${i}`}
            aria-controls={`amz-why-p${i}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onMouseEnter={() => { if (window.matchMedia("(hover: hover)").matches) setActive(i); }}
            onKeyDown={(e) => onKey(e, i)}
          >
            {c.title}
          </button>
          <span className="amz-why__stem" aria-hidden="true" />
        </div>
      </div>
    );
  };

  return (
    <section id="engineers" className="amz-why" aria-labelledby="amz-why-title" data-screen-label="Why engineers choose AMZ">
      <div className="amz-why__bg" aria-hidden="true">
        <div className="amz-why__glow" />
        <div className="amz-why__grid" />
        <svg className="amz-why__flow" viewBox="0 0 1440 860" preserveAspectRatio="none">
          {FLOW_PATHS.map((d) => <path key={`b${d}`} className="base" d={d} />)}
          {FLOW_PATHS.map((d, i) => <path key={`s${d}`} className={`streak${STREAKS[i].warm ? " warm" : ""}`} d={d} style={{ animationDelay: STREAKS[i].delay }} />)}
        </svg>
      </div>

      <div className="amz-why__inner">
        <p className="amz-why__eyebrow">For the Design Community</p>
        <h2 className="amz-why__title" id="amz-why-title">Why Mechanical Engineers Choose AMZ</h2>

        <div className="amz-why__map" role="tablist" aria-label="Four checks">
          {point(0)}
          {point(1)}
          <div className="amz-why__hub" aria-hidden="true">
            <div className="amz-why__orbit" />
            <div className="amz-why__img">
              <Image src="/images/why/four-checks-skyline.jpg" alt="" fill sizes="360px" style={{ objectFit: "cover" }} />
            </div>
            <div className="amz-why__hubtext">Four Checks</div>
          </div>
          {point(2)}
          {point(3)}
        </div>

        <div className="amz-why__detail" aria-live="polite">
          {CHECKS.map((c, i) => (
            <div key={c.pos} className="amz-why__panel" id={`amz-why-p${i}`} role="tabpanel" aria-labelledby={`amz-why-t${i}`} hidden={active !== i}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
