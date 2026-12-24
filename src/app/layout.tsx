import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Providers from "./providers";
import { preferencesScript } from "@/preferences";
import InlineScript from "@/utils/inlineScript";
import { personalInformation } from "@/data/personal";
import "./globals.css";
const siteUrl = "https://www.surajsureshkumar.com";
const fullName = `${personalInformation.firstName} ${personalInformation.lastName}`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: fullName,
      alternateName: ["surajsureshkumar", "Suraj Suresh Kumar", "Suraj S"],
      url: siteUrl,
      image: `${siteUrl}${personalInformation.photoUrl}`,
      jobTitle: "Full Stack Engineer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressCountry: "IN",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Rochester Institute of Technology",
          sameAs: "https://www.rit.edu",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Global Academy of Technology",
          sameAs: "https://www.gat.ac.in",
        },
      ],
      sameAs: [
        personalInformation.githubUrl,
        personalInformation.linkedInUrl,
        personalInformation.xUrl,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${fullName} | Portfolio`,
      publisher: { "@id": `${siteUrl}/#person` },
      about: { "@id": `${siteUrl}/#person` },
      inLanguage: "en",
    },
  ],
};
const mainFont = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-main",
  adjustFontFallback: false,
  fallback: ["system-ui", "arial"],
});
const siteTitle = `${fullName} | Portfolio`;
const siteDescription =
  "Suraj Sureshkumar is a full stack developer in Bengaluru, India, working with TypeScript, Next.js, Python and AWS. Master's in Computer Science from RIT.";
export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    images: [personalInformation.photoUrl],
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={mainFont.variable} suppressHydrationWarning>
      <head>
        <InlineScript code={preferencesScript} />
      </head>
      <body>
        <InlineScript
          type="application/ld+json"
          code={JSON.stringify(structuredData).replace(/</g, "\\u003c")}
        />
        <AppRouterCacheProvider>
          <Providers>{children}</Providers>
        </AppRouterCacheProvider>
        <Analytics />
      </body>
    </html>
  );
}
