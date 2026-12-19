import "./globals.css";
import Link from "next/link";
import type { ReactNode } from "react";
import { CONTACT_EMAIL, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const metadata = {
  title: { default: `${SITE_NAME}: NEET mock tests`, template: `%s | ${SITE_NAME}` },
  description: SITE_TAGLINE,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site">
          <Link href="/" className="brand">{SITE_NAME}</Link>
          <nav>
            <Link href="/chapter-tests">Chapter tests</Link>
            <Link href="/mock-tests">Mock tests</Link>
            <Link href="/history">My attempts</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site">
          <p>{SITE_NAME} · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </footer>
      </body>
    </html>
  );
}
