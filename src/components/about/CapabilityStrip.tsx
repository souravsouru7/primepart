"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/primepart/Reveal";
import { moved } from "@/lib/hover";
import { capabilities } from "./about-data";

export default function CapabilityStrip() {
  const [active, setActive] = useState(0);

  return (
    <section id="capabilities" className="bg-[#FFFCFD] py-16 text-[#0B0F19] sm:py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-6 xl:px-10">
        <Reveal>
          <h2 className="font-[family-name:var(--font-wide)] text-[clamp(1.7rem,3.6vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
            All{" "}
            <span className="font-[family-name:var(--font-serif)] font-medium italic tracking-[-0.01em] text-[#0A2FE9]">
              under one roof
            </span>
          </h2>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:flex lg:h-[540px] lg:gap-3">
          {capabilities.map((item, index) => {
            const open = active === index;
            return (
              <li
                key={item.title}
                style={{ "--grow": open ? 2.6 : 1 } as React.CSSProperties}
                className="relative h-[330px] min-w-0 overflow-hidden rounded-2xl transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:h-auto lg:basis-0 lg:[flex-grow:var(--grow)]"
                onMouseMove={(event) => moved(event) && setActive(index)}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 760px"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#060A0F] via-[#060A0F]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 lg:w-[400px] lg:p-4 xl:p-6">
                  <h3 className="font-[family-name:var(--font-wide)] text-xl font-bold tracking-[-0.03em] text-[#F7B500] lg:text-[0.85rem] xl:text-[1.2rem]">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[15px] leading-relaxed text-white/85 transition-opacity duration-500 lg:h-[4.9em] ${
                      open ? "lg:opacity-100 lg:delay-200" : "lg:opacity-0"
                    }`}
                  >
                    {item.text}
                  </p>
                </div>
                {/* Desktop only: lets keyboard and touch users open a panel */}
                <button
                  type="button"
                  aria-label={`Show ${item.title}`}
                  aria-pressed={open}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className="absolute inset-0 hidden rounded-2xl focus-visible:!outline-offset-[-4px] lg:block"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
