import { MotionConfig } from "motion/react";

import type { Route } from "./+types/home";
import { Hero } from "~/components/hero";
import { Nav } from "~/components/nav";
import {
  Access,
  Commodities,
  Compliance,
  Footer,
  Markets,
  PitToPort,
  Process,
  Statement,
} from "~/components/sections";
import { CONTACT_EMAIL } from "~/lib/content";
import { useRevealOnScroll } from "~/lib/hooks";
import { parseAccessRequest, submitAccessRequest } from "~/lib/waitlist.server";

const TITLE = "Lynzi: copper cathode and 3T minerals, traded on verified ground";
const DESCRIPTION =
  "Lynzi connects vetted producers of copper cathode, tin, tantalum and tungsten with refiners, smelters and industrial buyers. Documented provenance, independent inspection, bank-settled trades, for buyers worldwide.";
const SHORT_DESCRIPTION = "Vetted counterparties, documented provenance and bank-settled trades in copper and 3T minerals.";

const SITE = "https://lynzi.io";
const OG_IMAGE = `${SITE}/og-image.png`;

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Lynzi",
  url: SITE,
  logo: `${SITE}/icon-512.png`,
  ...(CONTACT_EMAIL ? { email: CONTACT_EMAIL } : {}),
  description: DESCRIPTION,
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  areaServed: "Worldwide",
};

export function meta({}: Route.MetaArgs) {
  return [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { name: "robots", content: "index, follow" },
    { tagName: "link", rel: "canonical", href: `${SITE}/` },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Lynzi" },
    { property: "og:locale", content: "en_GB" },
    { property: "og:url", content: `${SITE}/` },
    { property: "og:title", content: "Lynzi: copper cathode and 3T minerals" },
    { property: "og:description", content: SHORT_DESCRIPTION },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Lynzi: copper and 3T, traded on verified ground." },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Lynzi: copper cathode and 3T minerals" },
    { name: "twitter:description", content: SHORT_DESCRIPTION },
    { name: "twitter:image", content: OG_IMAGE },
    { "script:ld+json": ORGANIZATION },
  ];
}

/** Handles both "Request access" forms on the page. */
export async function action({ request }: Route.ActionArgs) {
  const parsed = parseAccessRequest(await request.formData());
  if ("ok" in parsed) return parsed;
  return submitAccessRequest(parsed);
}

export default function Home() {
  useRevealOnScroll();
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Statement />
        <PitToPort />
        <Commodities />
        <Process />
        <Compliance />
        <Markets />
        <Access />
      </main>
      <Footer />
    </MotionConfig>
  );
}
