import type { Metadata } from "next";
import Link from "next/link";

import BlueprintBackdrop from "../_components/BlueprintBackdrop";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import { AMZ_COMPANY } from "../_lib/contact";
import { pageMetadata } from "../_lib/seo";
import CostarsForm from "./CostarsForm";

export const metadata: Metadata = pageMetadata({
  title: "COSTARS Program | AMZ Energy Systems",
  description:
    "AMZ Energy Systems is a COSTARS member, so Pennsylvania schools and municipalities can buy HVAC equipment and installation through cooperative purchasing.",
  path: "/costars-program",
});

/* The four steps of a COSTARS purchase, each with its icon. */
const STEPS = [
  {
    title: "Confirm You Qualify",
    text: "Local public procurement units and state-affiliated entities in Pennsylvania are eligible, including school districts, municipalities and authorities. Registration runs through the PA Department of General Services.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
        <path d="M8.5 12l2.5 2.5 4.5-4.5" />
      </>
    ),
  },
  {
    title: "Tell Us the Scope",
    text: "Same conversation as any project: what the building is doing, the equipment category and the timeline. We price it against the COSTARS contract instead of a separate bid.",
    icon: (
      <>
        <path d="M4 6h16M4 12h10M4 18h7" />
        <circle cx="18" cy="17" r="3" />
        <path d="M20.2 19.2L22 21" />
      </>
    ),
  },
  {
    title: "Purchase Through COSTARS",
    text: "No separate competitive bid on your end. That is the point of a cooperative purchasing program: the contract has already cleared that step.",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
  },
  {
    title: "Install, Same as Any Job",
    text: "Design-build, utility incentive management and commissioning run exactly as on any other project. COSTARS changes the procurement path, not the field work.",
    icon: (
      <>
        <path d="M3 21h18M5 21V10l7-5 7 5v11" />
        <path d="M10 21v-6h4v6" />
      </>
    ),
  },
];

/* COSTARS page: blueprint-blue hero with the programme summary beside the enquiry form, then
   the four steps of a COSTARS purchase. Styles live under .amz-cs and .amz-cp in globals.css. */
export default function CostarsProgramPage() {
  return (
    <div style={{ fontFamily: "var(--font-body)", color: "#191C1F", background: "#FFFFFF" }}>
      <SiteHeader />
      <main id="main">
        <section className="amz-cs" aria-labelledby="amz-cs-title">
          <BlueprintBackdrop />
          <div className="amz-cs__inner">
            <nav aria-label="Breadcrumb" className="amz-in__crumbs">
              <Link href="/" className="amz-back" aria-label={`Back to ${AMZ_COMPANY} home`} title="Back to Home">
                <span className="amz-back-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M20 12H4M10 6l-6 6 6 6" />
                  </svg>
                </span>
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">COSTARS Program</span>
            </nav>
            <div className="amz-cs__wrap">
              <div>
                <p className="amz-in__pill">COSTARS Program</p>
                <h1 className="amz-cs__title" id="amz-cs-title">
                  A Faster Procurement Path for <em>Pennsylvania Public Entities</em>
                </h1>
                <p className="amz-cs__lede">Pennsylvania&rsquo;s Cooperative Purchasing Program (COSTARS) lets local public procurement units and state-affiliated entities buy at competitive prices, without running a separate bid.</p>
                <dl className="amz-cs__facts">
                  <div><dt>Territory</dt><dd>Pennsylvania</dd></div>
                  <div><dt>Eligible Buyers</dt><dd>LPPUs &amp; state entities</dd></div>
                  <div><dt>Categories</dt><dd>17</dd></div>
                </dl>
                <p className="amz-cs__member">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.8 2.8L16 10" /></svg>
                  AMZ Energy Systems is a COSTARS member
                </p>
              </div>
              <CostarsForm />
            </div>
          </div>
        </section>

        <section className="amz-cp" aria-labelledby="amz-cp-title">
          <div className="amz-cp__inner">
            <div className="amz-cp__head">
              <p className="amz-rg__eyebrow">How It Works</p>
              <h2 className="amz-cp__h" id="amz-cp-title">How a COSTARS Purchase Runs</h2>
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
            <div className="amz-cp__foot">
              <a className="amz-cp__btn" href="#costars-form">
                Start Your COSTARS Project
                <span aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg></span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
