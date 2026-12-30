import { origin } from "../content/seo";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";
import { site } from "../content/site";
import { sections } from "../components/sections";
import { PortfolioNavigation } from "../components/blog/BlogButton";
import { AnkanSplash } from "../components/AnkanSplash";
import "@fontsource-variable/inter";
import "../content/theme.css";
import "./globals.css";
import styles from "./layout.module.css";

export const metadata: Metadata = {
  icons: { icon: { url: new URL("/favicon.ico", origin), type: "image/x-icon", sizes: "64x64" } },
  metadataBase: new URL(origin),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.language}>
      <body>
        <AnkanSplash />
        <a className={styles.skip} href="#main">{site.labels.skip}</a>
        <main id="main" tabIndex={-1} className={styles.main}>
          {children}
        </main>
        <PortfolioNavigation initialIds={sections.map(section => section.id)} />
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
