"use client";

import Link from "next/link";
import { useState } from "react";

import BlueprintBackdrop from "../_components/BlueprintBackdrop";

/* Utility Incentive Management: "Find the Program for Your Building". A service-area map
   (not to scale) beside a three-step explainer, then the three programs compared side by side
   with their rows aligned. Hovering or focusing an area on the map highlights its program
   card, and clicking it scrolls to the card. Styles live under .amz-rg in globals.css. */

type Region = "pa" | "nj" | "de";

type Program = {
  region: Region;
  area: string;
  title: string;
  utility: string;
  value: string;
  bestFor: string;
  covers: string[];
  steps: string[];
  links: { label: string; href: string }[];
};

const PROGRAMS: Program[] = [
  {
    region: "pa",
    area: "Eastern Pennsylvania",
    title: "PECO Incentive Program",
    utility: "PECO",
    value: "Rebates, grants and discounts",
    bestFor: "Facilities in PECO territory, most of our Eastern Pennsylvania install base",
    covers: ["Lighting upgrades", "HVAC equipment", "Insulation improvements", "Smart thermostats"],
    steps: ["Free energy audit and assessment", "Equipment scope matched to eligible measures", "Application filed alongside the mechanical proposal", "Rebate processed after install and inspection"],
    links: [{ label: "PECO Business Incentives", href: "https://www.peco.com/business" }],
  },
  {
    region: "nj",
    area: "South Jersey",
    title: "New Jersey Direct Install Program",
    utility: "Atlantic City Electric",
    value: "Up to 70% of eligible upgrade cost",
    bestFor: "Small and medium-sized South Jersey businesses under the program’s size threshold",
    covers: ["Lighting", "HVAC systems", "Refrigeration"],
    steps: ["Free energy assessment", "Turnkey scope and pricing at the discounted rate", "Full project management through the utility’s contractor network", "Installed and commissioned under the program’s requirements"],
    links: [{ label: "Atlantic City Electric Direct Install Program", href: "https://homeenergysavings.atlanticcityelectric.com/business/direct-install-program" }],
  },
  {
    region: "de",
    area: "Delaware & Other Territories",
    title: "Utility, State & Federal Programs",
    utility: "Utility, state and federal",
    value: "Every available incentive, checked",
    bestFor: "Buildings without a named program like PECO or Direct Install",
    covers: ["Utility-specific commercial rebates", "State energy-office programs", "Federal tax incentives where equipment qualifies"],
    steps: ["Identify which programs apply to the utility account", "Estimate the incentive value against the proposed scope", "File and track the application to approval", "Hand over the paperwork trail with the closeout package"],
    links: [
      { label: "Delaware Energy Efficiency Investment Fund", href: "https://dnrec.delaware.gov/climate-coastal-energy/energy-office/programs/eeif/" },
      { label: "Energize Delaware for Business", href: "https://energizedelaware.org/business/" },
    ],
  },
];

const ZONES: { region: Region; label: string; path: string; text: { x: number; y: number; anchor?: "end" } ; aria: string }[] = [
  { region: "pa", label: "Eastern PA", path: "M310 54 L430 48 L452 78 L472 96 L458 126 L478 156 L458 194 L432 218 L402 234 L310 238 Z", text: { x: 352, y: 150 }, aria: "Eastern Pennsylvania: PECO Incentive Program" },
  { region: "nj", label: "South Jersey", path: "M470 178 L584 176 L578 232 L548 302 L512 334 L492 304 L472 254 L458 218 Z", text: { x: 492, y: 222 }, aria: "South Jersey: New Jersey Direct Install Program" },
  { region: "de", label: "Delaware", path: "M408 238 L432 235 L444 262 L462 300 L472 346 L422 346 L412 300 Z", text: { x: 400, y: 368, anchor: "end" }, aria: "Delaware: Utility, State and Federal Programs" },
];

const Check = () => (
  <span className="amz-rg__chk" aria-hidden="true">
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
  </span>
);

export default function IncentivePrograms() {
  const [hi, setHi] = useState<Region | null>(null);

  const goTo = (region: Region) => {
    setHi(region);
    const card = document.getElementById(`program-${region}`);
    if (!card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    card.focus({ preventScroll: true });
  };

  return (
    <section className="amz-rg" aria-labelledby="amz-rg-title">
      <div className="amz-rg__inner">
        <div className="amz-rg__head">
          <p className="amz-rg__eyebrow">Utility Incentives</p>
          <h2 className="amz-rg__h" id="amz-rg-title">Find the Program for Your Building</h2>
          <p className="amz-rg__lede">Where your building is decides which incentives apply. Pick your area to see the program, what it covers and how we handle it.</p>
        </div>

        <div className="amz-rg__pick">
          <div className="amz-rg__mapbox">
            <svg className="amz-rg__map" viewBox="20 30 600 340" role="group" aria-label="Service area map, not to scale" onMouseLeave={() => setHi(null)}>
              <defs>
                <pattern id="rgdots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#C7CBD1" /></pattern>
              </defs>
              <g className="amz-rg__land">
                <path d="M40 70 L430 48 L452 78 L472 96 L458 126 L478 156 L458 194 L432 218 L402 234 L40 244 Z" />
                <path d="M484 46 L564 76 L558 124 L588 152 L578 232 L548 302 L512 334 L492 304 L472 254 L458 218 L478 178 L462 134 L478 102 Z" />
                <path d="M408 238 L432 235 L444 262 L462 300 L472 346 L422 346 L412 300 Z" />
              </g>
              <text className="amz-rg__ctry" x="150" y="160">PENNSYLVANIA</text>
              <text className="amz-rg__ctry" x="508" y="96">NEW JERSEY</text>
              {ZONES.map((z) => (
                <a
                  key={z.region}
                  className={`amz-rg__zone${hi === z.region ? " is-hi" : ""}`}
                  href={`#program-${z.region}`}
                  data-region={z.region}
                  aria-label={z.aria}
                  onMouseEnter={() => setHi(z.region)}
                  onFocus={() => setHi(z.region)}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(z.region);
                  }}
                >
                  <path d={z.path} />
                  <text x={z.text.x} y={z.text.y} textAnchor={z.text.anchor}>{z.label}</text>
                </a>
              ))}
              <g className="amz-rg__pins" aria-hidden="true">
                <g transform="translate(452 202)"><circle r="6" /><text x="-10" y="-12" textAnchor="end">Philadelphia</text></g>
                <g transform="translate(556 276)"><circle r="6" /><text x="0" y="24" textAnchor="middle">Atlantic City</text></g>
                <g transform="translate(424 252)"><circle r="6" /><text x="-12" y="4" textAnchor="end">Wilmington</text></g>
              </g>
            </svg>
            <span className="amz-rg__note">Service area, not to scale</span>
          </div>
          <ol className="amz-rg__how">
            <li><b>1</b><div><strong>Find Your Area</strong><span>Tap Eastern PA, South Jersey, or Delaware on the map.</span></div></li>
            <li><b>2</b><div><strong>See Your Program</strong><span>Compare what each program covers and what you can get, side by side.</span></div></li>
            <li><b>3</b><div><strong>We Handle the Filing</strong><span>Every program follows a clear four-step process alongside your upgrade.</span></div></li>
          </ol>
        </div>

        <div className="amz-rg__grid" onMouseLeave={() => setHi(null)}>
          {PROGRAMS.map((p) => (
            <article
              key={p.region}
              className={`amz-rg__card${hi === p.region ? " is-hi" : ""}`}
              id={`program-${p.region}`}
              tabIndex={-1}
              aria-labelledby={`rg-${p.region}`}
              onMouseEnter={() => setHi(p.region)}
            >
              <header className="amz-rg__top">
                <p className="amz-rg__state">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
                  {p.area}
                </p>
                <h3 className="amz-rg__title" id={`rg-${p.region}`}>{p.title}</h3>
                <p className="amz-rg__util">{p.utility}</p>
              </header>
              <div className="amz-rg__value"><span className="amz-rg__lbl">What You Can Get</span><strong>{p.value}</strong></div>
              <div className="amz-rg__row"><span className="amz-rg__lbl">Best for</span><p>{p.bestFor}</p></div>
              <div className="amz-rg__row">
                <span className="amz-rg__lbl">What It Covers</span>
                <ul className="amz-rg__cov">{p.covers.map((c) => <li key={c}><Check />{c}</li>)}</ul>
              </div>
              <div className="amz-rg__row">
                <span className="amz-rg__lbl">How We Run It</span>
                <ol className="amz-rg__steps">{p.steps.map((s, i) => <li key={s}><span className="amz-rg__n">{i + 1}</span><span>{s}</span></li>)}</ol>
              </div>
              <div className="amz-rg__row amz-rg__links">
                <span className="amz-rg__lbl">Program Summary</span>
                {p.links.map((l) => (
                  <a key={l.href} className="amz-rg__link" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="amz-rg__cta">
          <BlueprintBackdrop edges />
          <div>
            <h3>Not Sure Which Program Applies?</h3>
            <p>Send us the building&rsquo;s address and the equipment you&rsquo;re planning to replace. We&rsquo;ll identify the utility and the programs it currently offers.</p>
          </div>
          <Link className="amz-rg__btn" href="/contact">
            Send a Message
            <span aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
