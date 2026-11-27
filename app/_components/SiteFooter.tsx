import Image from "next/image";
import Link from "next/link";

import { AMZ_CONTACT_HREF, AMZ_FOOTER_COLUMNS } from "../_lib/nav";
import BackToTop from "./BackToTop";
import NewsletterForm from "./NewsletterForm";

/* Shared footer for every page: logo, mission and "Send a Message" call-out, the link
   columns with the newsletter sign-up, then copyright, legal links and back-to-top, over
   an animated blueprint/airflow backdrop. Styles live under .amz-ft in globals.css. */

const FLOW_PATHS = [
  { d: "M-20 140 C 300 90, 640 200, 980 130 S 1380 110, 1460 160", delay: "0s", warm: false },
  { d: "M-20 470 C 280 520, 620 420, 960 480 S 1360 520, 1460 450", delay: "-6s", warm: true },
  { d: "M-20 700 C 340 660, 700 750, 1060 690 S 1400 670, 1460 720", delay: "-11s", warm: false },
];

export default function SiteFooter() {
  return (
    <footer className="amz-ft">
      <div className="amz-ft__bg" aria-hidden="true">
        <div className="amz-ft__grid" />
        <svg className="amz-ft__flow" viewBox="0 0 1440 800" preserveAspectRatio="none">
          {FLOW_PATHS.map((p) => <path key={`b${p.d}`} className="base" d={p.d} />)}
          {FLOW_PATHS.map((p) => <path key={`s${p.d}`} className={`streak${p.warm ? " warm" : ""}`} d={p.d} style={{ animationDelay: p.delay }} />)}
        </svg>
      </div>

      <div className="amz-ft__inner">
        <div className="amz-ft__top">
          <div>
            <Image className="amz-ft__logo" src="/images/logo/amz-logo-white.png" alt="AMZ Energy Systems" width={471} height={574} />
            <p className="amz-ft__mission">
              We engineer, install and maintain the mechanical systems that decide whether a building performs, and hand over the numbers that prove it.
            </p>
          </div>
          <div className="amz-ft__cta">
            <Link className="amz-ft__send" href={AMZ_CONTACT_HREF}>
              <span className="amz-ft__kicker">Get in Touch</span>
              <span className="amz-ft__sendrow">
                <span className="amz-ft__sendtext">Send a Message</span>
                <span className="amz-ft__sendcircle" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </span>
            </Link>
            <address className="amz-ft__office">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <a href="https://maps.google.com/?q=100+W+Oxford+Street+Suite+W1200+Philadelphia+PA+19122" target="_blank" rel="noopener noreferrer">
                100 W Oxford Street, Suite W1200
                <br />
                Philadelphia, PA 19122
              </a>
            </address>
          </div>
        </div>

        <nav className="amz-ft__cols" aria-label="Footer">
          {AMZ_FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="amz-ft__h">{col.heading}</h3>
              <ul className="amz-ft__list">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {/* Hash links back to the homepage need a full navigation to land on the anchor. */}
                    {l.href.startsWith("/#") ? <a href={l.href}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="amz-ft__news">
            <h3 className="amz-ft__h">Newsletter</h3>
            <p>Selection notes and spec changes, a few times a year. No sales mail.</p>
            <NewsletterForm />
          </div>
        </nav>

        <div className="amz-ft__bottom">
          <span>&copy; 2026 AMZ Energy Systems</span>
          <div className="amz-ft__legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/accessibility">Accessibility</Link>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
