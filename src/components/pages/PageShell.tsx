import type { ReactNode } from "react";
import SiteFooter from "@/components/primepart/SiteFooter";
import PillNav from "@/components/ui/PillNav";
import TargetCursor from "@/components/ui/TargetCursor";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <PillNav />
      {/* Two plates that part each time a page opens (CSS only) */}
      <div aria-hidden className="page-plates" />
      <main className="flex-1 bg-[#070B10] text-white">{children}</main>
      <SiteFooter />
      <TargetCursor />
    </>
  );
}
