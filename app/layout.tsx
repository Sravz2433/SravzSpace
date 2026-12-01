import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource-variable/inter/index.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./globals.css";
import { CollabProvider } from "@/components/CollabContext";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { Navigation } from "@/components/Navigation";
import { site } from "@/data/site";

const title = `${site.brand} — ${site.name} | Computational Biology & Machine Learning`;
const description =
  "SravzSpace — the research portfolio of Sravya Sri Mallampalli: computational biology, machine learning, bioinformatics and network science — publications, projects and collaborations.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.brand}` },
  applicationName: site.brand,
  description,
  keywords: [
    "computational biology",
    "machine learning",
    "bioinformatics",
    "network science",
    "genomics",
    "single-cell omics",
    "graph neural networks",
    "variant classification",
    "PhD applicant",
    "Sravya Sri Mallampalli",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: site.brand,
    url: site.url,
  },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#111317",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.brand,
  jobTitle: "Computational Biology and Machine Learning Researcher",
  url: site.url,
  sameAs: [site.github],
  knowsAbout: ["Computational biology", "Machine learning", "Bioinformatics", "Network science", "Genomics"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grain">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only z-[100] rounded bg-electric px-4 py-2 font-mono text-xs text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Loader />
        <CollabProvider>
          <Navigation />
          <main id="main">{children}</main>
          <Footer />
        </CollabProvider>
      </body>
    </html>
  );
}
