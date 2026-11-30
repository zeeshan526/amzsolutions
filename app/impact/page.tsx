import type { Metadata } from "next";
import Image from "next/image";

import CtaCard from "../_components/CtaCard";
import ImpactMosaic from "../_components/ImpactMosaic";
import PageHero from "../_components/PageHero";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import { ORGANIZATIONS } from "../_lib/organizations";
import { pageMetadata } from "../_lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Social Impact | AMZ Energy Systems",
  description:
    "The local and national charities AMZ Energy Systems supports, including Habitat Philadelphia, Caring for Friends and My Philly Parks, and recent team volunteer days.",
  path: "/impact",
});

/* Partners listed on this page: the organisations with a write-up of what the team does. */
const PARTNERS = ORGANIZATIONS.filter((o) => o.text);

/* Social Impact: hero, recent volunteer days (the homepage photo grid), the partner list
   and a prompt to suggest a partner. Partner rows are styled under .amz-so in globals.css. */
export default function ImpactPage() {
  return (
    <div style={{ fontFamily: "var(--font-body)", color: "#191C1F", background: "#FFFFFF" }}>
      <SiteHeader />
      <main id="main">
        <PageHero
          id="impact-title"
          crumb="Social Impact"
          pill="Social Impact"
          title={<>The Second Half of <em>&ldquo;Buildings and Communities&rdquo;</em></>}
          lede="Crew time, equipment and know-how given to organizations in the counties we work in."
          facts={[
            { label: "Organizations Supported", value: String(PARTNERS.length) },
            { label: "Where", value: "The counties we work in" },
          ]}
        />

        <ImpactMosaic eyebrow="In the Field" title="Recent Volunteer Days" />

        <section className="amz-so" aria-labelledby="amz-so-title">
          <div className="amz-so__in">
            <div className="amz-so__head">
              <p className="amz-rg__eyebrow">Our Partners</p>
              <h2 className="amz-so__h" id="amz-so-title">Organizations We Give Time to</h2>
              <p className="amz-so__lede">Five so far, added to as new partnerships form.</p>
            </div>
            <ul className="amz-so__list">
              {PARTNERS.map((o) => (
                <li key={o.name} className="amz-so__row">
                  <div className="amz-so__logo">
                    {o.logo ? (
                      <Image src={o.logo} alt={`${o.name} logo`} width={o.logoWidth ?? 140} height={140} />
                    ) : (
                      <span className="amz-so__mono" aria-hidden="true">{o.initials}</span>
                    )}
                  </div>
                  <div>
                    <div className="amz-so__top">
                      <h3 className="amz-so__n">{o.name}</h3>
                      <span className="amz-so__cause">{o.cause}</span>
                    </div>
                    <p className="amz-so__d">{o.text}</p>
                  </div>
                  <a className="amz-so__site" href={o.href} target="_blank" rel="noopener noreferrer" aria-label={`${o.name} website (opens in a new tab)`}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaCard
          id="impact-cta-title"
          eyebrow="Suggest a Partner"
          title="Know an Organization We Should Be Working With?"
          text="Tell us who, and what the need is. We can’t commit to everything, but we read every one of these."
          action={{ label: "Get in Touch", href: "/contact" }}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
