import type { Metadata } from "next";
import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import FAQ from "../components/sections/FAQ";
import Journal from "../components/sections/Journal";
import DownloadCTA from "../components/sections/DownloadCTA";
import JsonLd from "../components/seo/JsonLd";
import {
  softwareApplicationSchema,
  faqSchema,
} from "../lib/structured-data";
import { FAQ_ITEMS } from "../lib/faq";
import { SITE_DESCRIPTION, SITE_TITLE, pageMetadata } from "../lib/seo";

export const metadata: Metadata = pageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={[softwareApplicationSchema(), faqSchema(FAQ_ITEMS)]} />
      <Hero />
      <Features />
      <Journal />
      <FAQ />
      <DownloadCTA />
    </>
  );
}
