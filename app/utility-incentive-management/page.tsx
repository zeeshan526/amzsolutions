import type { Metadata } from "next";

import PageMasthead from "../_components/PageMasthead";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import IncentivePrograms from "./IncentivePrograms";
import { pageMetadata } from "../_lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Utility Incentive Management | AMZ Energy Systems",
  description:
    "PECO rebates, the NJ Direct Install Program and other utility, state and federal incentives, identified, estimated and filed for your HVAC project.",
  path: "/utility-incentive-management",
});

export default function UtilityIncentiveManagementPage() {
  return (
    <div style={{ fontFamily: "var(--font-body)", color: "#191C1F", background: "#FFFFFF" }}>
      <SiteHeader />
      <main id="main">
        <PageMasthead
          eyebrow="Technologies & Services"
          breadcrumbSection="Technologies & Services"
          title="Utility Incentive Management"
          intro="Energy-efficiency upgrades come with real money on the table from utilities, states and the federal government. We identify what a project qualifies for, estimate the value up front, and file the paperwork so it actually gets paid."
          stats={[
            { label: "Programs Tracked", value: "3+" },
            { label: "Territory", value: "Eastern PA · S. NJ · DE" },
            { label: "NJ Direct Install Coverage", value: "Up to 70%" },
          ]}
        />

        <IncentivePrograms />
      </main>
      <SiteFooter />
    </div>
  );
}
