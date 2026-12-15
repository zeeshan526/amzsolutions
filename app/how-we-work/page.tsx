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
    "How AMZ Energy Systems works, from spec sheet to start-up: send drawings, receive the selection, and get install and start-up support.",
  path: "/how-we-work",
});

/* The three process steps, each with its icon. */
const STEPS = [
  {
    title: "Send Drawings",
    sub: "Share the Load",
    text: "Send drawings, specs or a rough scope. Our engineering sales associates review it same-week.",
    icon: (
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M12 18v-6M9 15l3-3 3 3" />
      </>
    ),
  },
  {
    title: "Receive Selection",
    sub: "Get the Selection",
    text: "We match the right manufacturer and equipment to the application, budget and schedule.",
    icon: (
      <>
        <path d="M12 4v16M5 20h14" />
        <path d="M5 8h14" />
        <path d="M5 8l-2.5 6a2.5 2.5 0 0 0 5 0zM19 8l-2.5 6a2.5 2.5 0 0 0 5 0z" />
      </>
    ),
  },
  {
    title: "Install & Startup Support",
    sub: "Build with Support",
    text: "Submittals, start-up coordination and post-install support from a rep who stays on the job.",
    icon: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4h6v3H9zM9 13l2 2 4-4" />
      </>
    ),
  },
];

/* How We Work: hero, the three process steps, the four checks engineers can verify (shared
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
            { label: "Process Steps", value: "3" },
            { label: "Named Contact", value: "Start to finish" },
          ]}
        />

        <section className="amz-cp" aria-labelledby="hww-steps">
          <div className="amz-cp__inner">
            <div className="amz-cp__head">
              <p className="amz-rg__eyebrow">Our Process</p>
              <h2 className="amz-cp__h" id="hww-steps">From Spec Sheet to <span style={{ whiteSpace: "nowrap" }}>Start-Up</span></h2>
            </div>
            <ol className="amz-cp__list amz-cp__list--3">
              {STEPS.map((st, i) => (
                <li key={st.title} className="amz-cp__step">
                  <span className="amz-cp__dot" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{st.icon}</svg>
                  </span>
                  <p className="amz-cp__num">Step {i + 1}</p>
                  <h3 className="amz-cp__t">{st.title}</h3>
                  <p className="amz-cp__sub">{st.sub}</p>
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
