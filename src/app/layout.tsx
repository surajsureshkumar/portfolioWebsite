import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Providers from "./providers";
import "./globals.css";
const mainFont = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-main",
  adjustFontFallback: false,
  fallback: ["system-ui", "arial"],
});
export const metadata: Metadata = {
  title: "Suraj Sureshkumar | Portfolio",
  description: "Personal portfolio of Suraj Sureshkumar",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={mainFont.variable}>
      <body>
        <noscript>
          <style>
            {"[data-reveal]{opacity:1 !important;transform:none !important}"}
          </style>
        </noscript>
        <AppRouterCacheProvider>
          <Providers>{children}</Providers>
        </AppRouterCacheProvider>
        <Analytics />
      </body>
    </html>
  );
}
