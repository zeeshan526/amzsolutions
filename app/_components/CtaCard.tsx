import Link from "next/link";

/* Closing call-to-action card for the service pages: a rounded blueprint-blue panel with the
   eyebrow, heading and line of copy on the left and the action button on the right. The
   airflow lines and grid stay on the right side, clear of the copy. Styles live under
   .amz-st in globals.css. */

/** Airflow lines behind the card, shared with the legal pages' contact card. */
export const CTA_FLOW_PATHS = [
  { d: "M-20 80 C 240 30, 540 140, 860 80 S 1300 50, 1460 110", delay: "0s", warm: false },
  { d: "M-20 230 C 220 280, 520 180, 840 240 S 1280 290, 1460 210", delay: "-6s", warm: true },
  { d: "M-20 380 C 300 340, 640 430, 980 370 S 1380 350, 1460 400", delay: "-10s", warm: false },
];

export default function CtaCard({
  id,
  eyebrow,
  title,
  text,
  action,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  action: { label: string; href: string };
}) {
  return (
    <section className="amz-st" aria-labelledby={id}>
      <div className="amz-st__card">
        <div className="amz-st__bg" aria-hidden="true">
          <div className="amz-st__grid" />
          <svg className="amz-st__flow" viewBox="0 0 1440 440" preserveAspectRatio="none">
            {CTA_FLOW_PATHS.map((p) => <path key={`b${p.d}`} className="base" d={p.d} />)}
            {CTA_FLOW_PATHS.map((p) => <path key={`s${p.d}`} className={`streak${p.warm ? " warm" : ""}`} d={p.d} style={{ animationDelay: p.delay }} />)}
          </svg>
        </div>
        <div>
          <p className="amz-st__eyebrow">{eyebrow}</p>
          <h2 className="amz-st__h" id={id}>{title}</h2>
          <p className="amz-st__p">{text}</p>
        </div>
        <Link className="amz-st__btn" href={action.href}>
          {action.label}
          <span aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
