import Image from "next/image";

import { SPECIFIER_URL } from "../_lib/specifier";

/* "AMZ Specifier" section (formerly "Why Mechanical Engineers Choose AMZ"): heading, the
   skyline hub with its orbit ring, and a single button out to the AMZ
   Specifier app. Styles live under .amz-why in globals.css. */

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
  return (
    <section id="engineers" className="amz-why" aria-labelledby="amz-why-title" data-screen-label="AMZ Specifier">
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
        <h2 className="amz-why__title" id="amz-why-title">AMZ Specifier &ndash; Design &amp; Select HVAC Equipment</h2>

        <div className="amz-why__solo" aria-hidden="true">
          <div className="amz-why__hub">
            <div className="amz-why__orbit" />
            <div className="amz-why__orbit amz-why__orbit--in" />
            <div className="amz-why__img">
              <Image src="/images/why/specifier-skyline.jpg" alt="" fill sizes="420px" style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>

        <div className="amz-why__ctarow">
          <a className="amz-why__cta" href={SPECIFIER_URL} target="_blank" rel="noopener noreferrer">
            Open the AMZ Specifier
            <span aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
