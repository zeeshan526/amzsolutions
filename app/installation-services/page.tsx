import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

import PageMasthead from "../_components/PageMasthead";
import CtaCard from "../_components/CtaCard";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import { pageMetadata } from "../_lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Installation Services | AMZ Energy Systems",
  description:
    "Design-build construction, utility incentive management and integrated financing for commercial HVAC installations, from plant room to rooftop.",
  path: "/installation-services",
});

/* The three services that run underneath every installation, each linking to its page. */
const PILLARS = [
  {
    title: "Design-Build Construction",
    text: "One contract, one team accountable for the drawings and the install, coordinated so a change on paper doesn't become a surprise on site.",
    href: "/products-by-system-type",
    linkLabel: "See the Equipment We Specify",
    icon: (
      <>
        <path d="M3 21l3.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11z" />
        <path d="M13.5 7.5l3 3" />
        <path d="M14 21h7" />
      </>
    ),
  },
  {
    title: "Utility & Incentive Management",
    text: "We identify, estimate and secure the utility and federal incentives a project qualifies for, and file the paperwork so the rebate actually lands.",
    href: "/utility-incentive-management",
    linkLabel: "See the Incentive Programs",
    icon: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18" />
        <path d="M7 15h3" />
        <path d="M15.5 13.2l1.3 1.3 2.4-2.6" />
      </>
    ),
  },
  {
    title: "Integrated Financing Solutions",
    text: "Where the upfront cost is the obstacle, our funding-partner network gets project financing in front of you alongside the mechanical proposal, not after it.",
    href: "/contact",
    linkLabel: "Ask About Financing",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M14.8 9.2c-.5-.8-1.5-1.3-2.8-1.3-1.6 0-2.8.8-2.8 2 0 2.9 5.8 1.4 5.8 4.2 0 1.2-1.2 2.1-3 2.1-1.4 0-2.5-.6-3-1.5M12 6.5v1.4M12 16.2v1.3" />
      </>
    ),
  },
];

/* The four things that keep a schedule honest, each with its icon. */
const FOUR_THINGS = [
  {
    title: "Team Collaboration",
    text: "We work alongside the engineer, owner and contractor from the design review onward, so decisions are made together, not handed over.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
        <path d="M15 14.2c2.6-.3 4.8 1.2 5.5 4.3" />
      </>
    ),
  },
  {
    title: "Clear Project Objectives",
    text: "Scope, schedule constraints and performance targets are agreed up front, and every selection arrives with its load basis attached.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1.2" />
      </>
    ),
  },
  {
    title: "Flexible Problem-Solving",
    text: "Shutdown windows, occupied floors and rooftop crane picks are planned around from day one, not discovered on site.",
    icon: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-.4-.4-2.1z" />,
  },
  {
    title: "Quality Assurance",
    text: "Every connection is inspected against the submittal before it\u2019s closed up, and start-up readings are documented, not eyeballed.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
        <path d="M8.5 12l2.5 2.5 4.5-4.5" />
      </>
    ),
  },
];

/* Airflow lines drifting across the dark backdrop; one carries the warm accent. */
const FLOWS = [
  { d: "M-20 120 C 300 70, 620 180, 960 120 S 1380 90, 1460 150", delay: "0s", warm: false },
  { d: "M-20 300 C 260 350, 600 260, 920 310 S 1340 350, 1460 290", delay: "-5s", warm: true },
  { d: "M-20 520 C 280 480, 640 570, 980 510 S 1360 480, 1460 540", delay: "-9s", warm: false },
  { d: "M-20 700 C 320 660, 680 750, 1040 690 S 1400 670, 1460 720", delay: "-13s", warm: false },
];

export default function InstallationServicesPage() {
  return (
    <div style={{ fontFamily: "var(--font-body)", color: "#191C1F", background: "#FFFFFF" }}>
      <SiteHeader />
      <main id="main">
        <PageMasthead
          eyebrow="Technologies & Services"
          breadcrumbSection="Technologies & Services"
          title="Installation Services"
          intro="Design-build construction, utility incentive management and integrated financing, run by a team that coordinates the trades instead of handing them a spec and a deadline."
          stats={[
            { label: "Service Area", value: "Eastern PA · S. NJ · DE" },
            { label: "Process Pillars", value: "4" },
          ]}
        />

        {/* What's included: three linked cards, each with its icon */}
        <section className="amz-wi" aria-labelledby="amz-wi-title">
          <div className="amz-wi__inner">
            <div className="amz-wi__head">
              <p className="amz-rg__eyebrow">Installation Services</p>
              <h2 className="amz-wi__h" id="amz-wi-title">What&rsquo;s Included in an AMZ Installation</h2>
              <p className="amz-wi__lede">The mechanical work is the visible part. These three run underneath it on every project.</p>
            </div>
            <div className="amz-wi__grid">
              {PILLARS.map((p) => (
                <Link key={p.title} className="amz-wi__card" href={p.href}>
                  <span className="amz-wi__ic" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{p.icon}</svg>
                  </span>
                  <h3 className="amz-wi__t">{p.title}</h3>
                  <p className="amz-wi__d">{p.text}</p>
                  <span className="amz-wi__more">
                    {p.linkLabel}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How a job runs: the four things, as cards over the dark blueprint backdrop (same
            treatment as the About page Values section) */}
        <section className="amz-vl" aria-labelledby="amz-fk-title">
          <div className="amz-vl__bg" aria-hidden="true">
            <div className="amz-vl__glow" />
            <div className="amz-vl__grid" />
            <svg className="amz-vl__flow" viewBox="0 0 1440 800" preserveAspectRatio="none">
              {FLOWS.map((f) => <path key={`b${f.d}`} className="base" d={f.d} />)}
              {FLOWS.map((f) => <path key={`s${f.d}`} className={`streak${f.warm ? " warm" : ""}`} d={f.d} style={{ animationDelay: f.delay }} />)}
            </svg>
          </div>
          <div style={{ position: "relative", zIndex: 1, maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 760, margin: "0 auto clamp(36px,5vw,56px)", textAlign: "center" }}>
              <p className="amz-vl__eyebrow">How a Job Runs</p>
              <h2 id="amz-fk-title" style={{ fontWeight: 700, fontSize: "clamp(1.625rem,1.17rem + 1.94vw,2.4375rem)", lineHeight: 1.15, letterSpacing: "-.012em", margin: 0, color: "#FFFFFF" }}>
                The Four Things That Keep a Schedule Honest
              </h2>
            </div>
            <div className="amz-vl__cards amz-vl__cards--4">
              {FOUR_THINGS.map((t, i) => (
                <article key={t.title} className="amz-vl__card" style={{ "--i": i } as CSSProperties}>
                  <span className="amz-vl__ic" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {t.icon}
                    </svg>
                  </span>
                  <h3 className="amz-vl__t">{t.title}</h3>
                  <p className="amz-vl__d">{t.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <CtaCard
          id="install-cta-title"
          eyebrow="Planning an Installation"
          title="Tell Us the Scope and the Schedule Constraint"
          text="A summer shutdown window, an occupied floor, a rooftop crane pick: tell us the constraint first and the install plan follows."
          action={{ label: "Contact Us", href: "/contact" }}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
