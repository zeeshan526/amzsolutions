import Link from "next/link";
import type { ReactNode } from "react";

import { AMZ_COMPANY } from "../_lib/contact";
import BlueprintBackdrop from "./BlueprintBackdrop";

/* Text-only page hero on the blueprint-blue backdrop: breadcrumb, pill, a heading whose
   highlighted words turn amber, the intro line and an optional facts row. Used by How We
   Work and Social Impact. Shares the breadcrumb and pill styles with the Insights hero;
   the rest lives under .amz-hw in globals.css. */

export default function PageHero({
  id,
  crumb,
  pill,
  title,
  lede,
  facts,
}: {
  id: string;
  crumb: string;
  pill: string;
  /** Heading; wrap the highlighted words in <em>. */
  title: ReactNode;
  lede: string;
  facts?: { label: string; value: string }[];
}) {
  return (
    <section className="amz-hw" aria-labelledby={id}>
      <BlueprintBackdrop />
      <div className="amz-hw__wrap">
        <nav aria-label="Breadcrumb" className="amz-in__crumbs">
          <Link href="/" className="amz-back" aria-label={`Back to ${AMZ_COMPANY} home`} title="Back to Home">
            <span className="amz-back-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M20 12H4M10 6l-6 6 6 6" />
              </svg>
            </span>
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <p className="amz-in__pill">{pill}</p>
        <h1 className="amz-hw__h1" id={id}>{title}</h1>
        <p className="amz-hw__lede">{lede}</p>
        {facts && facts.length > 0 && (
          <dl className="amz-hw__facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
