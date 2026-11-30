"use client";

import Image from "next/image";
import { useState } from "react";

/* Homepage Social Impact section: two rows of volunteer photos sized to their own aspect
   ratios. Each photo shows a title pill; hovering or focusing it (or tapping, on touch
   screens) reveals the full caption. Styles live under .amz-si in globals.css. */

type Tile = { src: string; w: number; h: number; alt: string; title: string; text: string };

const ROWS: Tile[][] = [
  [
    { src: "tree-planting", w: 1000, h: 750, alt: "Team members planting a tree beside a creek", title: "Tree Planting", text: "Planting new trees along the creek on a fall volunteer day." },
    { src: "park-cleanup", w: 751, h: 1000, alt: "Team members with brooms and shovels at a park cleanup", title: "Love Your Park Cleanup", text: "Sweeping paths, tidying beds and repairing fencing at a neighbourhood park." },
    { src: "meal-prep", w: 750, h: 1000, alt: "Volunteers preparing sandwiches in a large kitchen", title: "Caring for Friends Meal Prep", text: "Making sandwiches in the Caring for Friends kitchen for neighbours in need." },
    { src: "meal-boxes", w: 1000, h: 751, alt: "Team beside a cart stacked with packed food boxes", title: "Packing Meals to Deliver", text: "Loading packed meal boxes for delivery with Caring for Friends." },
  ],
  [
    { src: "donation-drive", w: 750, h: 1000, alt: "Donated coats, toys and home goods collected in a building lobby", title: "Clothing and Home Goods Drive", text: "Coats, bedding, toys and home goods collected at our lobby drop-off point." },
    { src: "volunteer-visit", w: 1000, h: 751, alt: "Team members kneeling with a dog", title: "Volunteer Visit", text: "Meeting one of the dogs during a team volunteer visit." },
    { src: "food-sorting", w: 1000, h: 751, alt: "Team sorting food donations in a warehouse", title: "Sorting Food Donations", text: "Portioning and packing donated food during a team volunteer shift." },
    { src: "chester-eastside-flyer", w: 750, h: 1000, alt: "Flyer for the AMZ clothing and home goods donation drive benefiting Chester Eastside", title: "Benefiting Chester Eastside", text: "Our drive supporting Chester Eastside, which advances education, equity and opportunity for residents of Chester, PA." },
  ],
];

const FLOW_PATHS = [
  { d: "M-20 70 C 280 30, 600 130, 920 70 S 1340 40, 1460 100", delay: "0s", warm: false },
  { d: "M-20 230 C 240 280, 560 190, 880 240 S 1300 290, 1460 220", delay: "-6s", warm: true },
  { d: "M-20 520 C 300 480, 640 570, 980 510 S 1360 480, 1460 540", delay: "-10s", warm: false },
  { d: "M-20 800 C 320 760, 680 850, 1040 790 S 1380 770, 1460 820", delay: "-3s", warm: false },
  { d: "M-20 980 C 280 1020, 620 940, 960 990 S 1360 1030, 1460 970", delay: "-12s", warm: true },
];

export default function ImpactMosaic({
  eyebrow = "Social Impact",
  title = "The Second Half of \u201cBuildings and Communities\u201d",
}: { eyebrow?: string; title?: string } = {}) {
  const [open, setOpen] = useState<string | null>(null);

  // Touch screens have no hover: tap a photo to show its details, tap again to hide.
  const toggle = (key: string) => {
    if (window.matchMedia("(hover: hover)").matches) return;
    setOpen((current) => (current === key ? null : key));
  };

  return (
    <section id="impact" className="amz-si" aria-labelledby="amz-si-title" data-screen-label="Social impact">
      <div className="amz-si__bg" aria-hidden="true">
        <div className="amz-si__glow" />
        <div className="amz-si__gridbg" />
        <svg className="amz-si__flow" viewBox="0 0 1440 1060" preserveAspectRatio="none">
          {FLOW_PATHS.map((p) => <path key={`b${p.d}`} className="base" d={p.d} />)}
          {FLOW_PATHS.map((p) => <path key={`s${p.d}`} className={`streak${p.warm ? " warm" : ""}`} d={p.d} style={{ animationDelay: p.delay }} />)}
        </svg>
      </div>

      <div className="amz-si__head amz-head">
        <p className="amz-si__eyebrow">{eyebrow}</p>
        <h2 className="amz-si__title" id="amz-si-title">{title}</h2>
      </div>

      <div className="amz-si__grid">
        {ROWS.map((row, r) => (
          <div key={r} className="amz-si__row">
            {row.map((t) => (
              <figure
                key={t.src}
                className={`amz-si__tile${open === t.src ? " is-open" : ""}`}
                tabIndex={0}
                onClick={() => toggle(t.src)}
                style={{ flex: `${(t.w / t.h).toFixed(4)} 1 0`, aspectRatio: `${t.w} / ${t.h}` }}
              >
                <Image src={`/images/impact/home/${t.src}.jpg`} alt={t.alt} fill sizes="(max-width: 760px) 50vw, 25vw" />
                <figcaption>
                  <span className="amz-si__t">{t.title}</span>
                  <span className="amz-si__d">{t.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
