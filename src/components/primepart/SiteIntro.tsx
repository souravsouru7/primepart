"use client";

import { usePathname } from "next/navigation";
import Opening from "@/components/ui/Opening";
import ScrollProgress from "./ScrollProgress";

/** Opening on every first page; Home has its own scroll gauge instead of the bar. */
export default function SiteIntro() {
  const pathname = usePathname();
  return (
    <>
      {pathname === "/" ? null : <ScrollProgress />}
      <Opening />
    </>
  );
}
