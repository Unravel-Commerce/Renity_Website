import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/layout/Footer";
import WaitlistProvider from "../components/WaitlistProvider";
import JsonLd from "../components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "../lib/structured-data";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  ORG,
} from "../lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Renity",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "shared meal planner",
    "family meal planner app",
    "meal planning app for couples",
    "shared shopping list",
    "weekly meal planner",
    "shopping list app",
    "recipe organizer",
    "cook mode",
    "Renity",
  ],
  authors: [{ name: ORG.name }],
  creator: ORG.name,
  publisher: ORG.name,
};

export const viewport: Viewport = {
  themeColor: "#8F7872",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <WaitlistProvider>
          <Navbar />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </WaitlistProvider>
        <Analytics />
      </body>
    </html>
  );
}
