import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Providers from "./providers";
import LoadingScreen from "@/components/loading/LoadingScreen";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suraj Sureshkumar | Portfolio",
  description: "Personal portfolio of Suraj Sureshkumar",
};

// Root layout for every page. AppRouterCacheProvider makes MUI's
// styles render on the server, so the first paint is already styled.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <Providers>
            <LoadingScreen />
            {children}
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
