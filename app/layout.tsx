import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollCue } from "@/components/layout/scroll-cue";
import { MotionProvider } from "@/components/ui/motion";
import { company, contact } from "@/config/company";
import { absoluteUrl, asset } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: { default: `${company.name}: ${company.tagline}`, template: `%s | ${company.name}` },
  applicationName: company.name,
  icons: {
    icon: [
      { url: asset("/favicon.svg"), type: "image/svg+xml" },
      { url: asset("/brand/icon-32.png"), sizes: "32x32", type: "image/png" },
    ],
    apple: asset("/brand/apple-touch-icon.png"),
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#060606", colorScheme: "dark" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  slogan: company.tagline,
  description: "Software development and digital transformation for businesses in Uttar Pradesh, India.",
  url: absoluteUrl("/"),
  logo: absoluteUrl("/brand/icon-512.png"),
  founder: { "@type": "Person", name: company.founder },
  areaServed: [
    ...company.locations.map((name) => ({ "@type": "City", name })),
    { "@type": "State", name: company.region },
  ],
  ...(contact.email && { email: contact.email.label }),
  ...(contact.phone && { telephone: contact.phone.label }),
  ...(contact.social.length > 0 && { sameAs: contact.social.map((item) => item.href) }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-lg bg-fg px-4 py-2 font-semibold text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <ScrollCue />
        </MotionProvider>
      </body>
    </html>
  );
}
