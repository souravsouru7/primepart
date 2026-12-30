"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Reveal from "@/components/primepart/Reveal";
import { useReduced } from "@/components/ui/useMedia";
import PistonReveal from "./PistonReveal";
import { rodImage } from "./home-data";

export default function AboutTeaser() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <section
      ref={ref}
      id="about"
      className="relative flex min-h-[100svh] scroll-mt-0! items-end overflow-clip bg-[#070B10] text-white"
    >
      <motion.div style={reduced ? undefined : { y }} className="absolute -inset-y-[10%] inset-x-0">
        <Image src={rodImage} alt="" fill sizes="(max-width: 1023px) 180vh, 100vw" className="object-cover object-[60%_50%]" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,16,0.1)_0%,rgba(7,11,16,0.45)_45%,rgba(7,11,16,0.95)_100%)]" />
      <PistonReveal />
      <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 pt-40 sm:px-10 lg:pb-24 xl:px-16">
        <Reveal>
          <h2 className="max-w-[15ch] text-[clamp(2.3rem,6.6vw,6.8rem)] font-light leading-[0.98] tracking-[-0.055em]">
            Supply the parts. Build the power.{" "}
            <span className="text-[#F7B500]">Keep it running.</span>
          </h2>
          <div className="mt-8 flex flex-col gap-7 lg:mt-12 lg:flex-row lg:items-center lg:gap-16">
            <p className="max-w-[36rem] text-[17px] leading-relaxed text-white/85">
              Hydraulic systems perform best when the people who supply the
              parts, build the power units, and maintain the machinery work as
              one team.
            </p>
            <Link
              href="/about"
              className="group inline-flex h-12 w-fit shrink-0 items-center gap-2.5 rounded-full border border-white/35 px-6 text-[15px] font-medium transition-colors duration-300 hover:border-[#F7B500] hover:bg-[#F7B500] hover:text-[#15100A]"
            >
              About PrimePart
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
