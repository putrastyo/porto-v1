import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const title = "Putra Setyonugroho — Backend & DevOps Engineer";
const description =
  "Software engineering student in North Jakarta working across backend architecture, DevOps, and AI-integrated applications. Designing databases, building APIs, and shipping the infrastructure behind them.";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Putra Setyonugroho",
  },
  description,
  keywords: [
    "Putra Setyonugroho",
    "Backend Engineer",
    "DevOps Engineer",
    "Software Engineering",
    "Laravel",
    "Go",
    "Next.js",
    "PostgreSQL",
    "IPB University",
  ],
  authors: [{ name: "Putra Setyonugroho" }],
  creator: "Putra Setyonugroho",
  openGraph: {
    type: "website",
    locale: "en_US",
    title,
    description,
    siteName: "Putra Setyonugroho",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#fafaf9",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-line focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
