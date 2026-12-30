import type { Metadata } from "next";
import { Playfair_Display, Unbounded } from "next/font/google";
import AboutCta from "@/components/about/AboutCta";
import AboutStory from "@/components/about/AboutStory";
import ApproachTimeline from "@/components/about/ApproachTimeline";
import CapabilityStrip from "@/components/about/CapabilityStrip";
import FlythroughHero from "@/components/about/FlythroughHero";
import SiteFooter from "@/components/primepart/SiteFooter";
import PillNav from "@/components/ui/PillNav";

const wide = Unbounded({ variable: "--font-wide", subsets: ["latin"] });
const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: "italic",
});

export const metadata: Metadata = {
  title: "About Us — PrimePart Industries",
  description:
    "PRIMEPART INDUSTRIES Pvt Ltd provides hydraulic products, engineering services, and maintenance support to manufacturing and engineering industries.",
};

export default function AboutPage() {
  return (
    <div className={`${wide.variable} ${serif.variable}`}>
      <PillNav />
      <main>
        <FlythroughHero />
        <AboutStory />
        <ApproachTimeline />
        <CapabilityStrip />
        <AboutCta />
      </main>
      <SiteFooter />
    </div>
  );
}
