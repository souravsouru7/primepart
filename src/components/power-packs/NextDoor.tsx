"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useReduced } from "@/components/ui/useMedia";

/** The next page's photo opens from the middle as the visitor reaches the end. */
export default function NextDoor({ label, href, image }: { label: string; href: string; image: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const clipPath = useTransform(scrollYProgress, [0.15, 1], ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"]);

  return (
    <Link ref={ref} href={href} aria-label={`Next page: ${label}`} className="group relative flex h-[62svh] items-center justify-center overflow-hidden bg-[#070B10] text-white lg:h-[80svh]">
      <motion.span aria-hidden style={reduced ? undefined : { clipPath }} className="absolute inset-0">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none" />
        <span className="absolute inset-0 bg-[#070B10]/45 transition-colors duration-700 group-hover:bg-[#070B10]/25" />
      </motion.span>
      <span aria-hidden className="relative text-[clamp(2.9rem,12vw,14rem)] font-light leading-none tracking-[-0.065em]">{label}</span>
    </Link>
  );
}
