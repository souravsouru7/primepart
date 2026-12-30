import type { Metadata } from "next";
import ComponentCatalogue from "@/components/pages/ComponentCatalogue";
import NextPage from "@/components/pages/NextPage";
import PageHero from "@/components/pages/PageHero";
import PageShell from "@/components/pages/PageShell";

export const metadata: Metadata = {
  title: "Hydraulic Components — PrimePart Industries",
  description:
    "Hydraulic pumps, motors, valves, hoses, fittings, filtration, and measurement instruments for new builds, retrofits, and replacements.",
};

export default function ComponentsPage() {
  return (
    <PageShell>
      <PageHero
        title="Components"
        lead="Components and accessories for industrial machinery, matched to your working pressure, flow, duty cycle, and fluid. For new builds, retrofits, and replacement jobs."
        image="/images/primepart/home/hero-cylinder.webp"
      />
      <ComponentCatalogue />
      <NextPage
        prompt="Original part no longer available? We can help identify suitable alternatives and explain the trade-offs."
        message="Hello PrimePart, I need help finding a hydraulic component."
        next={{ label: "Power packs", href: "/power-packs", image: "/images/primepart/about/scene-machine-navy.webp" }}
      />
    </PageShell>
  );
}
