import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { jsonLdHtml, OG_IMAGE, ORGANIZATION_JSON_LD, SITE_URL } from "./_lib/seo";

/* Site typography: Overpass for headings and titles, Archivo for everything else. Both are
   self-hosted variable fonts (latin, weights 100-900, from Fontsource, OFL-1.1) so builds
   never depend on fetching from Google Fonts, which broke the Vercel build. */
const archivo = localFont({
  src: "./fonts/archivo-latin-wght.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
});

const overpass = localFont({
  src: "./fonts/overpass-latin-wght.woff2",
  variable: "--font-overpass",
  weight: "100 900",
  display: "swap",
});

const HOME_TITLE = "AMZ Energy Systems | Building Performance";
const HOME_DESCRIPTION =
  "Commercial HVAC equipment, installation and utility incentives for engineers, owners and contractors in Eastern PA, South Jersey, and Delaware.";

/* Site-wide defaults. The homepage is a client component and can't export metadata, so
   these values double as its title, description and canonical; every other page sets its
   own through pageMetadata(). */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  applicationName: "AMZ Energy Systems",
  alternates: { canonical: "/" },
  openGraph: { title: HOME_TITLE, description: HOME_DESCRIPTION, url: "/", siteName: "AMZ Energy Systems", locale: "en_US", type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: HOME_DESCRIPTION, images: [OG_IMAGE.url] },
};

/* Some antivirus browser extensions stamp bis_skin_checked="1" on every <div> before React
   hydrates, which React reports as a hydration mismatch (including on Next's own hidden
   metadata <div>, where suppressHydrationWarning can't be set). Strip that one attribute
   until the page has loaded; it has no meaning to the site. */
const STRIP_EXTENSION_ATTRS = `(function(){var a="bis_skin_checked",d=document;function s(n){n.removeAttribute&&n.removeAttribute(a)}function all(){d.querySelectorAll("["+a+"]").forEach(s)}var o=new MutationObserver(function(m){m.forEach(function(r){if(r.type==="attributes")s(r.target);else r.addedNodes.forEach(function(n){if(n.nodeType===1){s(n);n.querySelectorAll&&n.querySelectorAll("["+a+"]").forEach(s)}})})});o.observe(d.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:[a]});d.addEventListener("DOMContentLoaded",all);addEventListener("load",function(){all();setTimeout(function(){o.disconnect()},3000)})})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Keep smooth scrolling for in-page anchors, but let Next.js jump straight to the top on
      // page navigation (Next 16 no longer does this unless asked; without it a long page
      // could land partway down or at the footer of the next page).
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${overpass.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      {/* suppressHydrationWarning applies one level deep only, so <body> needs its own:
          extensions (Grammarly, ColorZilla) stamp attributes on it before React hydrates. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: STRIP_EXTENSION_ATTRS }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(ORGANIZATION_JSON_LD)} />
        {children}
      </body>
    </html>
  );
}
