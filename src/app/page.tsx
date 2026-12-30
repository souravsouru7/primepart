import AboutTeaser from "@/components/home/AboutTeaser";
import BrandMarquee from "@/components/home/BrandMarquee";
import ClosingScene from "@/components/home/ClosingScene";
import ComponentIndex from "@/components/home/ComponentIndex";
import HomeContact from "@/components/home/HomeContact";
import HomeHero from "@/components/home/HomeHero";
import IndustryRail from "@/components/home/IndustryRail";
import { CornerGauge } from "@/components/home/PressureGauge";
import PressureLine from "@/components/home/PressureLine";
import ServiceCube from "@/components/home/ServiceCube";
import SiteFooter from "@/components/primepart/SiteFooter";
import PillNav from "@/components/ui/PillNav";
import TargetCursor from "@/components/ui/TargetCursor";

export default function Home() {
  return (
    <>
      <PillNav />
      <main className="flex-1">
        <HomeHero />
        <PressureLine>
          <ServiceCube />
          <ComponentIndex />
          <IndustryRail />
          <BrandMarquee />
          <AboutTeaser />
        </PressureLine>
        <HomeContact />
        <ClosingScene />
      </main>
      <SiteFooter />
      <CornerGauge />
      <TargetCursor />
    </>
  );
}
