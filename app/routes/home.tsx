import type { Route } from "./+types/home";
import { Hero } from "~/components/hero";
import { Nav } from "~/components/nav";
import {
  Access,
  Commodities,
  Compliance,
  Footer,
  Nairobi,
  PitToPort,
  Process,
  Statement,
} from "~/components/sections";
import { IMAGES } from "~/lib/content";
import { useRevealOnScroll } from "~/lib/hooks";
import { parseAccessRequest, submitAccessRequest } from "~/lib/waitlist.server";

const TITLE = "Lynzi — Copper cathode & 3T minerals, traded on verified ground";
const DESCRIPTION =
  "Lynzi connects vetted producers of copper cathode, tin, tantalum and tungsten with refiners, smelters and industrial buyers. Documented provenance, independent inspection, bank-settled trades. Based in Nairobi.";

export function meta({}: Route.MetaArgs) {
  return [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { property: "og:title", content: "Lynzi — Copper cathode & 3T minerals" },
    { property: "og:description", content: "Vetted counterparties. Documented provenance. Bank-settled trades." },
    { property: "og:url", content: "https://lynzi.io" },
    { property: "og:type", content: "website" },
    { property: "og:image", content: IMAGES.hero },
    { name: "twitter:card", content: "summary_large_image" },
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
    <>
      <Nav />
      <main>
        <Hero />
        <Statement />
        <PitToPort />
        <Commodities />
        <Process />
        <Compliance />
        <Nairobi />
        <Access />
      </main>
      <Footer />
    </>
  );
}
