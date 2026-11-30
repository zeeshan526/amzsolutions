import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import BlueprintBackdrop from "../../_components/BlueprintBackdrop";
import SiteFooter from "../../_components/SiteFooter";
import SiteHeader from "../../_components/SiteHeader";
import { AMZ_CONTACT_HREF } from "../../_lib/nav";
import { INDUSTRIES, industryHref } from "../../_lib/industries";
import { pageMetadata } from "../../_lib/seo";

/* Industry page: blueprint-blue hero with the industry photo, "What We Design Around" as
   four checked points, the other industries as photo cards, and a closing prompt. Styles
   live under .amz-ip in globals.css. */

/* The homepage section that lists every industry; the breadcrumb and "All Industries" link
   go back to it. */
const ALL_INDUSTRIES_HREF = "/#verticals";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata(props: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) return {};
  const meta = pageMetadata({ title: `${industry.name} | AMZ Energy Systems`, description: industry.description, path: industryHref(industry.slug) });
  return { ...meta, openGraph: { ...meta.openGraph, images: [{ url: industry.image, alt: industry.imageAlt }] }, twitter: { ...meta.twitter, images: [industry.image] } };
}

const Arrow = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default async function IndustryPage(props: PageProps<"/industries/[slug]">) {
  const { slug } = await props.params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) notFound();
  const others = INDUSTRIES.filter((i) => i.slug !== slug);

  return (
    <div style={{ fontFamily: "var(--font-body)", color: "#191C1F", background: "#FFFFFF" }}>
      <SiteHeader />
      <main id="main" className="amz-ip">
        <section className="amz-ip__hero" aria-labelledby="amz-ip-title">
          <BlueprintBackdrop />
          <div className="amz-ip__wrap">
            <nav aria-label="Breadcrumb" className="amz-in__crumbs">
              <a href={ALL_INDUSTRIES_HREF} className="amz-back" aria-label="Back to Industries" title="Back to Industries">
                <span className="amz-back-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M20 12H4M10 6l-6 6 6 6" />
                  </svg>
                </span>
              </a>
              <span aria-hidden="true">/</span>
              <a href={ALL_INDUSTRIES_HREF} className="amz-ip__crumb">Industries</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{industry.name}</span>
            </nav>
            <div className="amz-ip__split">
              <div>
                <p className="amz-in__pill">{industry.category}</p>
                <h1 className="amz-ip__h1" id="amz-ip-title">{industry.name}</h1>
                <p className="amz-ip__lede">{industry.lede}</p>
                <Link className="amz-ip__btn" href={AMZ_CONTACT_HREF}>
                  Talk to an Engineer
                  <span aria-hidden="true"><Arrow /></span>
                </Link>
              </div>
              <figure className="amz-ip__photo">
                <Image src={industry.image} alt={industry.imageAlt} fill sizes="(max-width: 980px) 100vw, 600px" preload />
              </figure>
            </div>
          </div>
        </section>

        <section className="amz-ip__sec" aria-labelledby="amz-ip-design">
          <div className="amz-ip__in">
            <div className="amz-ip__head">
              <p className="amz-rg__eyebrow">{industry.name}</p>
              <h2 className="amz-ip__h2" id="amz-ip-design">What We Design Around</h2>
            </div>
            <ul className="amz-ip__pts">
              {industry.points.map((p) => (
                <li key={p}>
                  <span className="amz-ip__ic" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="amz-ip__others" aria-labelledby="amz-ip-others">
          <div className="amz-ip__ohead">
            <h2 className="amz-ip__oh" id="amz-ip-others">Other Industries We Serve</h2>
            <a className="amz-ip__oall" href={ALL_INDUSTRIES_HREF}>All Industries<Arrow /></a>
          </div>
          <div className="amz-ip__ogrid">
            {others.map((o) => (
              <Link key={o.slug} className="amz-ip__ocard" href={industryHref(o.slug)}>
                <Image src={o.image} alt="" fill sizes="(max-width: 980px) 50vw, 290px" />
                <span className="amz-ip__ocap">
                  <span className="amz-ip__ocat">{o.category}</span>
                  <span className="amz-ip__ot">{o.name}<Arrow /></span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className="amz-ip__cta">
          <div className="amz-ip__ctain">
            <BlueprintBackdrop edges />
            <div>
              <h2>Planning a Project in {industry.name}?</h2>
              <p>Tell us what the building is doing and the constraint you&rsquo;re working around. We&rsquo;ll tell you how we&rsquo;d approach it.</p>
            </div>
            <Link className="amz-ip__btn" href={AMZ_CONTACT_HREF}>
              Talk to an Engineer
              <span aria-hidden="true"><Arrow /></span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
