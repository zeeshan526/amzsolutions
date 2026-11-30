import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import BlueprintBackdrop from "../_components/BlueprintBackdrop";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";
import { AMZ_COMPANY } from "../_lib/contact";
import { INSIGHT_ARTICLES, type InsightArticle } from "../_lib/insights";
import { pageMetadata } from "../_lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insights | AMZ Energy Systems",
  description:
    "Articles on building decarbonization, energy policy, utility incentives and practical HVAC strategy for building owners and engineers.",
  path: "/insights",
});

/* Insights index: blueprint-blue hero, the featured article as a wide card overlapping the
   hero, then the rest as a three-up grid. Each card is one link (the title's ::after covers
   the card) with the source document as a separate link on top. Styles live under .amz-in
   in globals.css. */

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function SourceLink({ article }: { article: InsightArticle }) {
  return (
    <a className="amz-in__src" href={article.resource.href} target="_blank" rel="noopener noreferrer">
      {article.resource.label}
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17L17 7M9 7h8v8" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const fit = (a: InsightArticle) => (a.imageFit === "contain" ? { objectFit: "contain" as const, background: "#FFFFFF", padding: 10 } : undefined);

export default function InsightsPage() {
  const [featured, ...articles] = INSIGHT_ARTICLES;
  return (
    <div style={{ fontFamily: "var(--font-body)", color: "#191C1F", background: "#FFFFFF" }}>
      <SiteHeader />
      <main id="main" className="amz-in">
        <section className="amz-in__hero" aria-labelledby="amz-in-title">
          <BlueprintBackdrop />
          <div className="amz-in__wrap">
            <nav aria-label="Breadcrumb" className="amz-in__crumbs">
              <Link href="/" className="amz-back" aria-label={`Back to ${AMZ_COMPANY} home`} title="Back to Home">
                <span className="amz-back-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M20 12H4M10 6l-6 6 6 6" />
                  </svg>
                </span>
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Insights</span>
            </nav>
            <p className="amz-in__pill">Insights</p>
            <h1 className="amz-in__h1" id="amz-in-title">
              Ideas for <em>Better Buildings</em>
            </h1>
            <p className="amz-in__lede">The systems, policies and practical decisions shaping a more efficient built environment, for the people who design, own and operate buildings.</p>
          </div>
        </section>

        <section className="amz-in__main" aria-label="Articles">
          <article className="amz-in__feat">
            <div className="amz-in__fimg">
              <Image src={featured.image} alt={featured.imageAlt} fill sizes="(max-width: 980px) 100vw, 620px" preload style={fit(featured)} />
              <span className="amz-in__fbadge">Featured</span>
            </div>
            <div className="amz-in__fbody">
              <p className="amz-in__meta"><span className="amz-in__cat">{featured.category}</span><span>{featured.readTime}</span></p>
              <h2 className="amz-in__ft"><Link href={`/insights/${featured.slug}`}>{featured.title}</Link></h2>
              <p className="amz-in__fex">{featured.dek}</p>
              <div className="amz-in__foot">
                <span className="amz-in__fbtn" aria-hidden="true">Read Article<span><Arrow /></span></span>
                <SourceLink article={featured} />
              </div>
            </div>
          </article>

          <div className="amz-in__more">
            <div className="amz-in__mhead">
              <h2 className="amz-in__mh">More Insights</h2>
              <p className="amz-in__count">{articles.length} more articles</p>
            </div>
            <div className="amz-in__cards">
              {articles.map((a) => (
                <article key={a.slug} className="amz-in__card">
                  <div className="amz-in__media">
                    <Image src={a.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 380px" style={fit(a)} />
                  </div>
                  <div className="amz-in__cbody">
                    <p className="amz-in__meta"><span className="amz-in__cat">{a.category}</span><span>{a.readTime}</span></p>
                    <h3 className="amz-in__ct"><Link href={`/insights/${a.slug}`}>{a.title}</Link></h3>
                    <p className="amz-in__ex">{a.dek}</p>
                    <div className="amz-in__foot">
                      <span className="amz-in__read" aria-hidden="true">Read Article<Arrow /></span>
                      <SourceLink article={a} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
