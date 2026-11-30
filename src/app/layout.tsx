import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Providers from "./providers";
import "./globals.css";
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
    <html lang="en">
      <body>
        <noscript>
          <style>
            {"[data-reveal]{opacity:1 !important;transform:none !important}"}
          </style>
        </noscript>
        <AppRouterCacheProvider>
          <Providers>{children}</Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
