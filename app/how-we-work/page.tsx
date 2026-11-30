import type { Metadata } from "next";

import CtaCard from "../_components/CtaCard";
import PageHero from "../_components/PageHero";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import WhyEngineers from "../_components/WhyEngineers";
import { pageMetadata } from "../_lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How We Work | AMZ Energy Systems",
  description:
    "The four-step process AMZ Energy Systems runs on every mechanical project, from walking the building to handing over the commissioning readings.",
  path: "/how-we-work",
});

/* The four process steps, each with its icon. */
const STEPS = [
  {
    title: "Walk the Building",
    text: "Plant room, risers and the zones that complain. Before any selection is made, we look at what\u2019s actually there, not what the as-builts say should be there.",
    icon: (
      <>
        <path d="M3 21h18M5 21V8l7-4 7 4v13" />
        <path d="M9 21v-5h6v5M9 10h.01M15 10h.01" />
      </>
    ),
  },
  {
    title: "Measure and Model",
    text: "Metered load where it exists, modelled where it doesn\u2019t, and we always say which. A selection built on an assumption gets the assumption labelled, not hidden.",
    icon: (
      <>
        <path d="M4 19V5M4 19h16" />
        <path d="M8 15l3-4 3 2 5-6" />
      </>
    ),
  },
  {
    title: "Specify Together",
    text: "Options priced side by side, with the trade-off stated in plain terms: first cost against part-load efficiency, sound power against footprint, service life against lead time.",
    icon: (
      <>
        <path d="M12 4v16M5 20h14" />
        <path d="M5 8h14" />
        <path d="M5 8l-2.5 6a2.5 2.5 0 0 0 5 0zM19 8l-2.5 6a2.5 2.5 0 0 0 5 0z" />
      </>
    ),
  },
  {
    title: "Commission and Hand Over",
    text: "Start-up attended by the person who sized it, readings documented, and one name to call afterwards, not a service desk ticket number.",
    icon: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4h6v3H9zM9 13l2 2 4-4" />
      </>
    ),
  },
];

/* How We Work: hero, the four process steps, the four checks engineers can verify (shared
   with the homepage) and a closing prompt. */
export default function HowWeWorkPage() {
  return (
    <div style={{ fontFamily: "var(--font-body)", color: "#191C1F", background: "#FFFFFF" }}>
      <SiteHeader />
      <main id="main">
        <PageHero
          id="hww-title"
          crumb="How We Work"
          pill="How We Work"
          title={<>We Solve the Mechanical Problem <em>With You, Not for You</em></>}
          lede="Most mechanical problems arrive already half-diagnosed. The useful work happens where the engineer, the contractor and the owner look at the same numbers, so we start on the drawings, not the catalogue."
          facts={[
            { label: "Process Steps", value: "4" },
            { label: "Named Contact", value: "Start to finish" },
          ]}
        />

        <section className="amz-cp" aria-labelledby="hww-steps">
          <div className="amz-cp__inner">
            <div className="amz-cp__head">
              <p className="amz-rg__eyebrow">Our Process</p>
              <h2 className="amz-cp__h" id="hww-steps">Four Steps, One Named Contact</h2>
            </div>
            <ol className="amz-cp__list">
              {STEPS.map((st, i) => (
                <li key={st.title} className="amz-cp__step">
                  <span className="amz-cp__dot" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{st.icon}</svg>
                  </span>
                  <p className="amz-cp__num">Step {i + 1}</p>
                  <h3 className="amz-cp__t">{st.title}</h3>
                  <p className="amz-cp__d">{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <WhyEngineers />

        <CtaCard
          id="hww-cta-title"
          eyebrow="Start With the Drawings"
          title="Bring Us the Drawings, Not Just the Equipment List"
          text="We’d rather be in the design meeting than the bid pile."
          action={{ label: "Contact Us", href: "/contact" }}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
