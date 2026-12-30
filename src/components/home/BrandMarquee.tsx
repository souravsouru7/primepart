"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import Brackets from "@/components/ui/Brackets";
import { brandRows } from "./home-data";

export default function BrandMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="brands" className="relative overflow-clip bg-[#0B1118] py-20 text-white lg:py-32">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between xl:px-16">
        <h2 className="text-[clamp(2.4rem,7vw,7rem)] font-light uppercase leading-none tracking-[-0.055em]">
          <Brackets>Brands</Brackets>
        </h2>
        <p className="max-w-[30rem] text-[16px] leading-relaxed text-white/75 lg:text-[17px]">
          Hoses, pumps, valves, filters, and instruments from one team that
          understands how they work together. Product availability is subject to
          enquiry and application requirements.
        </p>
      </div>

      <ul className="sr-only">
        {brandRows.flat().map((brand) => (
          <li key={brand}>{brand}</li>
        ))}
      </ul>

      <div aria-hidden data-paused={paused} className="brand-marquee mt-14 grid gap-4 lg:mt-20 lg:gap-6">
        {brandRows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="brand-track flex w-max"
            style={{ animationDirection: rowIndex ? "reverse" : "normal" }}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className={`flex shrink-0 ${copy ? "motion-reduce:hidden" : "motion-reduce:w-screen motion-reduce:flex-wrap"}`}>
                {row.map((brand) => (
                  <span
                    key={brand}
                    className="flex items-center whitespace-nowrap pr-[0.5em] text-[clamp(2rem,5.4vw,5.6rem)] font-light leading-[1.15] tracking-[-0.05em] text-white/85 transition-colors duration-300 hover:text-[#F7B500]"
                  >
                    {brand}
                    <span className="ml-[0.5em] h-[0.13em] w-[0.13em] rotate-45 bg-[#F7B500]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-[1600px] flex-wrap gap-3 px-6 sm:px-10 xl:px-16">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="inline-flex h-11 items-center gap-2.5 rounded-full border border-white/20 px-5 text-[14px] text-white/80 motion-reduce:hidden transition-colors duration-300 hover:border-[#F7B500] hover:text-[#F7B500]"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          {paused ? "Play" : "Pause"}
        </button>
        <Link
          href="/brands"
          className="inline-flex h-11 items-center gap-2.5 rounded-full border border-white/20 px-5 text-[14px] text-white/80 transition-colors duration-300 hover:border-[#F7B500] hover:text-[#F7B500]"
        >
          All brands
          <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
