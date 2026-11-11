import type { Metadata } from "next";
import { Archivo, Source_Sans_3, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { jsonLdHtml, OG_IMAGE, ORGANIZATION_JSON_LD, SITE_URL } from "./_lib/seo";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const HOME_TITLE = "AMZ Energy Systems | Building Performance";
const HOME_DESCRIPTION =
  "Commercial HVAC equipment, installation and utility incentives for engineers, owners and contractors in Eastern PA, South Jersey and Delaware.";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${sourceSans.variable} ${plexMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      {/* suppressHydrationWarning applies one level deep only, so <body> needs its own:
          extensions (Grammarly, ColorZilla) stamp attributes on it before React hydrates. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(ORGANIZATION_JSON_LD)} />
        {children}
      </body>
    </html>
  );
}
