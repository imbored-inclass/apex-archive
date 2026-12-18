import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Apex Archive — The living encyclopedia of Formula One",
    template: "%s | Apex Archive",
  },
  description:
    "Explore the people, teams, machines, circuits, and seasons that shaped Formula One.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="footer-inner">
            <Link className="footer-brand" href="/">
              APEX ARCHIVE
            </Link>
            <p>
              An independent, community-minded archive. Not affiliated with
              Formula One or the FIA.
            </p>
            <Link href="/encyclopedia">Explore the archive ↗</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
