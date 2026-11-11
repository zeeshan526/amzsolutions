import type { Metadata } from "next";
import Link from "next/link";

import ArrowIcon from "../_components/ArrowIcon";
import PageMasthead from "../_components/PageMasthead";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import InstallationProcessStepper from "./InstallationProcessStepper";
import { pageMetadata } from "../_lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Installation Services | AMZ Energy Systems",
  description:
    "Design-build construction, utility incentive management and integrated financing for commercial HVAC installations, from plant room to rooftop.",
  path: "/installation-services",
});

const PILLARS = [
  {
    title: "Design-Build Construction",
    text: "One contract, one team accountable for the drawings and the install, coordinated so a change on paper doesn't become a surprise on site.",
    href: "/products-by-system-type",
    linkLabel: "See the Equipment We Specify",
  },
  {
    title: "Utility & Incentive Management",
    text: "We identify, estimate and secure the utility and federal incentives a project qualifies for, and file the paperwork so the rebate actually lands.",
    href: "/utility-incentive-management",
    linkLabel: "See the Incentive Programs",
  },
  {
    title: "Integrated Financing Solutions",
    text: "Where the upfront cost is the obstacle, our funding-partner network gets project financing in front of you alongside the mechanical proposal, not after it.",
    href: "/contact",
    linkLabel: "Ask About Financing",
  },
] as const;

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
            { label: "Service area", value: "Eastern PA · S. NJ · DE" },
            { label: "Process pillars", value: "4" },
          ]}
        />

        {/* Core pillars */}
        <section style={{ padding: "clamp(56px,8vw,88px) 0" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(20px,4vw,40px)" }}>
            <div style={{ maxWidth: 720, margin: "0 auto 48px", textAlign: "center" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.625rem,1.17rem + 1.94vw,2.4375rem)", lineHeight: 1.15, letterSpacing: "-.012em", margin: "0 0 16px" }}>
                What&rsquo;s Included in an AMZ Installation
              </h2>
              <p style={{ fontSize: "clamp(1.0625rem,.98rem + .35vw,1.25rem)", lineHeight: 1.6, color: "#444444", margin: 0 }}>
                The mechanical work is the visible part. These three run underneath it on every project.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: "clamp(16px,1.8vw,24px)" }}>
              {PILLARS.map((p) => (
                <article key={p.title} style={{ display: "flex", flexDirection: "column", background: "#FFFFFF", border: "1px solid #E3E5E8", borderRadius: 16, padding: "28px 26px" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 20, lineHeight: 1.35, margin: "0 0 12px" }}>{p.title}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "#444444", margin: "0 0 20px" }}>{p.text}</p>
                  <Link href={p.href} className="amz-link-arrow" style={{ marginTop: "auto", display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, color: "#1462A7", textDecoration: "none" }}>
                    {p.linkLabel}
                    <ArrowIcon />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process stepper */}
        <section style={{ padding: "clamp(64px,9vw,96px) 0", background: "#191C1F" }}>
          <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 clamp(20px,4vw,40px)" }}>
            <div style={{ maxWidth: 660, margin: "0 auto clamp(36px,5vw,52px)", textAlign: "center" }}>
              <p
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: "var(--font-display)",
                  fontStretch: "75%",
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  color: "#7DB9ED",
                  margin: "0 0 16px",
                }}
              >
                How a job runs
              </p>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.625rem,1.17rem + 1.94vw,2.4375rem)", lineHeight: 1.15, letterSpacing: "-.012em", margin: 0, color: "#FFFFFF" }}>
                The Four Things That Keep a Schedule Honest
              </h2>
            </div>
            <InstallationProcessStepper />
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "#0F4E85", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "relative", maxWidth: 1080, margin: "0 auto", padding: "clamp(48px,7vw,72px) clamp(20px,4vw,40px)", textAlign: "center" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.5rem,1.2rem + 1.2vw,2rem)", lineHeight: 1.2, color: "#FFFFFF", margin: "0 0 16px" }}>
              Tell Us the Scope and the Schedule Constraint
            </h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.6, color: "rgba(255,255,255,.86)", margin: "0 0 28px", maxWidth: "52ch", marginInline: "auto" }}>
              A summer shutdown window, an occupied floor, a rooftop crane pick, tell us the constraint first and the install plan follows.
            </p>
            <Link
              href="/contact"
              className="amz-btn-accent"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, height: 56, padding: "0 32px", borderRadius: 999, background: "#F99615", color: "#191C1F", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, textDecoration: "none" }}
            >
              Contact Us
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191C1F" strokeWidth="2.4" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
