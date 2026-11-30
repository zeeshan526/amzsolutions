import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import PageMasthead from "../_components/PageMasthead";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import { LINE_CARD_HREF } from "../_lib/lineCard";
import { pageMetadata } from "../_lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us | AMZ Energy Systems",
  description:
    "A locally owned Philadelphia HVAC provider: high-efficiency systems, low-carbon heating and healthy buildings in Eastern PA, South Jersey and Delaware.",
  path: "/about",
});

/* Team volunteering photos that rotate in the About banner's slideshow. */
const VOLUNTEER_SLIDES = [
  { src: "/images/impact/home/tree-planting.jpg", alt: "AMZ team members planting a tree beside a creek", caption: "Tree Planting" },
  { src: "/images/impact/home/meal-boxes.jpg", alt: "AMZ team beside a cart stacked with packed meal boxes at Caring for Friends", caption: "Packing Meals with Caring for Friends" },
  { src: "/images/impact/home/volunteer-visit.jpg", alt: "AMZ team members kneeling with a dog during a volunteer visit", caption: "Volunteer Visit" },
  { src: "/images/impact/home/food-sorting.jpg", alt: "AMZ team sorting food donations in a warehouse", caption: "Sorting Food Donations" },
  { src: "/images/impact/home/park-cleanup.jpg", alt: "AMZ team members with brooms and shovels at a park cleanup", caption: "Love Your Park Cleanup" },
  { src: "/images/impact/home/meal-prep.jpg", alt: "Volunteers preparing sandwiches in the Caring for Friends kitchen", caption: "Meal Prep with Caring for Friends" },
];

/* The three decarbonization pillars listed in the Who We Are section, each with its icon
   (a fan, a flame and a leaf). */
const PILLARS = [
  {
    title: "High-Efficiency Mechanical Systems",
    icon: (
      <>
        <path d="M12 10C12 6 13.6 3.4 16.2 4c2.1.5 1.6 3.6-1.8 5.8M14 12c4 0 6.6 1.6 6 4.2-.5 2.1-3.6 1.6-5.8-1.8M12 14c0 4-1.6 6.6-4.2 6-2.1-.5-1.6-3.6 1.8-5.8M10 12C6 12 3.4 10.4 4 7.8c.5-2.1 3.6-1.6 5.8 1.8" />
        <circle cx="12" cy="12" r="2" />
      </>
    ),
  },
  {
    title: "Low-Carbon Heating Solutions",
    icon: <path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.6-5.6 3.8-8.3.4 1.9 1.4 3 2.4 3.6.3-2.6 1.6-5 3.6-6.6-.3 2.9 3.2 5.6 3.2 10.6 0 4.1-2.6 6.9-6.5 6.9z" />,
  },
  {
    title: "Healthy and Sustainable Systems",
    icon: (
      <>
        <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
        <path d="M5 19c3-4 6-7 10-9" />
      </>
    ),
  },
];

const VALUES = [
  {
    title: "Sustainability",
    icon: (
      <>
        <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
        <path d="M5 19c3-4 6-7 10-9" />
      </>
    ),
    text: "Delivering solutions that support our clients' business and help reduce the broader impact of climate change on the buildings we all use.",
  },
  {
    title: "Family",
    icon: <path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z" />,
    text: "A locally-owned Philadelphia-area business that prioritizes doing right by clients over closing the next job fast.",
  },
  {
    title: "Social Impact",
    icon: (
      <>
        <path d="M12 20s-7-4.4-7-9.5A3.7 3.7 0 0 1 12 8a3.7 3.7 0 0 1 7 2.5C19 15.6 12 20 12 20z" />
        <path d="M9.5 12.5l1.8 1.8 3.4-3.6" />
      </>
    ),
    text: "Crew time and equipment given to local and national charitable organisations in the counties we work in.",
  },
];

/* Airflow lines drifting across the Values backdrop; one carries the warm accent. */
const VALUE_FLOWS = [
  { d: "M-20 120 C 300 70, 620 180, 960 120 S 1380 90, 1460 150", delay: "0s", warm: false },
  { d: "M-20 300 C 260 350, 600 260, 920 310 S 1340 350, 1460 290", delay: "-5s", warm: true },
  { d: "M-20 520 C 280 480, 640 570, 980 510 S 1360 480, 1460 540", delay: "-9s", warm: false },
  { d: "M-20 700 C 320 660, 680 750, 1040 690 S 1400 670, 1460 720", delay: "-13s", warm: false },
];

/* The four project steps shown in the How We Work call to action. */
const PROJECT_STEPS = [
  {
    label: "Survey",
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
        <circle cx="12" cy="9" r="2.5" />
      </>
    ),
  },
  {
    label: "Select",
    icon: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4h6v3H9zM9 12l2 2 4-4" />
      </>
    ),
  },
  { label: "Start-Up", icon: <path d="M5 19V9M10 19V5M15 19v-7M20 19V8" /> },
  {
    label: "Sign-Off",
    icon: (
      <>
        <path d="M4 17c3-1 4-8 7-8s1 6 4 6 2-3 5-3" />
        <path d="M4 21h16" />
      </>
    ),
  },
];

/* Airflow lines drifting behind the call to action; one carries the warm accent. */
const CTA_FLOWS = [
  { d: "M-20 90 C 260 40, 560 150, 880 90 S 1320 60, 1460 120", delay: "0s", warm: false },
  { d: "M-20 260 C 220 310, 520 210, 840 270 S 1280 320, 1460 240", delay: "-6s", warm: true },
  { d: "M-20 430 C 300 390, 640 480, 980 420 S 1380 400, 1460 450", delay: "-10s", warm: false },
];

/* Charities AMZ supports. Organisations without a logo file
   show their initials instead. */
const COMMUNITY_ORGS = [
  { name: "Stop Soldiers Suicide", cause: "Veteran Suicide Prevention", href: "https://stopsoldiersuicide.org/", initials: "SSS" },
  { name: "My Philly Parks", cause: "Parks and Green Space", href: "https://myphillypark.org/", logo: "/images/organizations/my-philly-parks.png", w: 140 },
  { name: "ACCT Philly", cause: "Animal Welfare", href: "https://acctphilly.org/", logo: "/images/organizations/acct-philly.png", w: 294 },
  { name: "Caring for Friends", cause: "Food Security", href: "https://caringforfriends.org/", logo: "/images/organizations/caring-for-friends.png", w: 140 },
  { name: "Habitat Philadelphia", cause: "Affordable Housing", href: "https://www.habitatphiladelphia.org/", initials: "HP" },
  { name: "Chester Eastside", cause: "Education and Opportunity", href: "https://chestereastside.org/", logo: "/images/organizations/chester-eastside.png", w: 140 },
];

export default function AboutPage() {
  return (
    <div style={{ fontFamily: "var(--font-body)", color: "#191C1F", background: "#FFFFFF" }}>
      <SiteHeader />
      <main id="main">
        <PageMasthead
          eyebrow="About Us"
          collage={[
            { src: "community-slides", alt: "", caption: "Community Involvement", slides: VOLUNTEER_SLIDES },
          ]}
          title="A Philadelphia-Area HVAC Solutions Provider, Built for the Long Service Life"
          intro="Decades of HVAC expertise brought to bear on high-efficiency mechanical systems, low-carbon heating and healthy buildings, for the engineers, owners and contractors across Eastern Pennsylvania, South Jersey and Delaware who have to live with the selection long after we leave site."
          stats={[
            { label: "Headquarters", value: "Philadelphia, PA" },
            { label: "Service area", value: "Eastern PA · S. NJ · DE" },
            { label: "Ownership", value: "Locally owned" },
          ]}
        />

        {/* Who we are: photo beside the mission and the three decarbonization pillars */}
        <section className="amz-who" aria-labelledby="amz-who-title">
          <div className="amz-who__inner">
            <div className="amz-who__media">
              <figure className="amz-who__photo">
                <Image src="/images/impact/home/volunteer-visit.jpg" alt="AMZ team members with a dog during a volunteer visit" fill sizes="(max-width: 900px) 100vw, 560px" />
              </figure>
              <span className="amz-who__frame" aria-hidden="true" />
            </div>
            <div className="amz-who__body">
              <p className="amz-who__eyebrow">Who We Are</p>
              <h2 className="amz-who__title" id="amz-who-title">
                <span>AMZ Brings Energy Efficiency</span> <span>to the Built Environment</span>
              </h2>
              <p>With decades of HVAC knowledge and experience, AMZ Energy Systems focuses on providing high-efficiency HVAC solutions for engineers, building owners and contractors.</p>
              <p>The world is moving rapidly to decarbonize buildings. AMZ focuses on three key pillars of decarbonization:</p>
              <ul className="amz-who__pillars">
                {PILLARS.map((p) => (
                  <li key={p.title}>
                    <span className="amz-who__ic" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        {p.icon}
                      </svg>
                    </span>
                    {p.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Values: dark blueprint backdrop (as in Why Engineers Choose AMZ) behind three cards */}
        <section className="amz-vl" aria-labelledby="amz-vl-title">
          <div className="amz-vl__bg" aria-hidden="true">
            <div className="amz-vl__glow" />
            <div className="amz-vl__grid" />
            <svg className="amz-vl__flow" viewBox="0 0 1440 800" preserveAspectRatio="none">
              {VALUE_FLOWS.map((f) => <path key={`b${f.d}`} className="base" d={f.d} />)}
              {VALUE_FLOWS.map((f) => <path key={`s${f.d}`} className={`streak${f.warm ? " warm" : ""}`} d={f.d} style={{ animationDelay: f.delay }} />)}
            </svg>
          </div>
          <div style={{ position: "relative", zIndex: 1, maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 660, margin: "0 auto clamp(36px,5vw,56px)", textAlign: "center" }}>
              <p style={{ fontFamily: "var(--font-display)", fontStretch: "75%", fontWeight: 700, fontSize: 12, letterSpacing: ".14em", textTransform: "uppercase", color: "#7DB9ED", margin: "0 0 16px" }}>
                What we operate on
              </p>
              <h2 id="amz-vl-title" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.625rem,1.17rem + 1.94vw,2.4375rem)", lineHeight: 1.15, letterSpacing: "-.012em", margin: 0, color: "#FFFFFF" }}>
                Three Values, Not a Slogan Wall
              </h2>
            </div>
            <div className="amz-vl__cards">
              {VALUES.map((v, i) => (
                <article key={v.title} className="amz-vl__card" style={{ "--i": i } as CSSProperties}>
                  <span className="amz-vl__ic" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {v.icon}
                    </svg>
                  </span>
                  <h3 className="amz-vl__t">{v.title}</h3>
                  <p className="amz-vl__d">{v.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Organisations we support: logo cards with each cause and a link to the charity's site */}
        <section className="amz-og" aria-labelledby="amz-og-title">
          <div className="amz-og__inner">
            <div className="amz-og__head">
              <p className="amz-og__eyebrow">Social Impact</p>
              <h2 className="amz-og__h" id="amz-og-title">Organizations We Proudly Support</h2>
              <p className="amz-og__lede">Local and national charities that share our mission to make buildings and our community better.</p>
            </div>
            <ul className="amz-og__grid">
              {COMMUNITY_ORGS.map((o) => (
                <li key={o.name} className="amz-og__card">
                  <div className="amz-og__logo">
                    {o.logo ? (
                      <Image src={o.logo} alt={`${o.name} logo`} width={o.w} height={140} />
                    ) : (
                      <span className="amz-og__mono" aria-hidden="true">{o.initials}</span>
                    )}
                  </div>
                  <div className="amz-og__body">
                    <h3 className="amz-og__name">{o.name}</h3>
                    <p className="amz-og__cause">{o.cause}</p>
                  </div>
                  <a className="amz-og__site" href={o.href} target="_blank" rel="noopener noreferrer" aria-label={`${o.name} website (opens in a new tab)`}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <div className="amz-og__foot">
              <a className="amz-og__cta" href={LINE_CARD_HREF} target="_blank" rel="noopener noreferrer">
                View Our Line Card
                <span aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </section>

        {/* How We Work call to action: the four project steps over the blueprint-blue backdrop */}
        <section className="amz-ct" aria-labelledby="amz-ct-title">
          <div className="amz-ct__bg" aria-hidden="true">
            <div className="amz-ct__grid" />
            <svg className="amz-ct__flow" viewBox="0 0 1440 500" preserveAspectRatio="none">
              {CTA_FLOWS.map((f) => <path key={`b${f.d}`} className="base" d={f.d} />)}
              {CTA_FLOWS.map((f) => <path key={`s${f.d}`} className={`streak${f.warm ? " warm" : ""}`} d={f.d} style={{ animationDelay: f.delay }} />)}
            </svg>
          </div>
          <div className="amz-ct__inner">
            <p className="amz-ct__eyebrow">How We Work</p>
            <h2 className="amz-ct__h" id="amz-ct-title">See How We Run a Project, Start to Finish</h2>
            <p className="amz-ct__lede">The process behind these pillars, and the four things mechanical engineers check before they&rsquo;ll put us on a spec.</p>
            <ol className="amz-ct__steps" aria-label="Project steps">
              {PROJECT_STEPS.map((st) => (
                <li key={st.label}>
                  <span className="amz-ct__dot" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {st.icon}
                    </svg>
                  </span>
                  <span className="amz-ct__lbl">{st.label}</span>
                </li>
              ))}
            </ol>
            <Link className="amz-ct__btn" href="/how-we-work">
              How We Work
              <span aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
