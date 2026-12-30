"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import Brackets from "@/components/ui/Brackets";
import { moved } from "@/lib/hover";
import PistonReveal from "./PistonReveal";
import { parts } from "./home-data";

export default function ComponentIndex() {
  const [active, setActive] = useState(0);

  return (
    <section id="products" className="relative scroll-mt-0! overflow-clip bg-[#FFFCFD] text-[#0B0F19]">
      <PistonReveal />
      <div className="mx-auto w-full max-w-[1600px] px-6 py-20 sm:px-10 lg:py-32 xl:px-16">
        <h2 className="text-[clamp(2.4rem,7vw,7rem)] font-light uppercase leading-none tracking-[-0.055em]">
          <Brackets tone="text-[#0A2FE9]">Components</Brackets>
        </h2>

        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:gap-20">
          <ul className="border-t border-[#0B0F19]/15">
            {parts.map((part, index) => {
              const open = active === index;
              return (
                <li key={part.title} className="border-b border-[#0B0F19]/15">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`part-${index}`}
                      onClick={() => setActive(index)}
                      onMouseMove={(event) => moved(event) && setActive(index)}
                      className={`flex w-full items-center justify-between gap-4 py-5 text-left text-[clamp(1.6rem,3.6vw,3.4rem)] font-light leading-tight tracking-[-0.045em] transition-[color,padding] duration-500 lg:py-6 ${
                        open ? "text-[#0A2FE9] lg:pl-4" : "hover:text-[#0A2FE9]"
                      }`}
                    >
                      {part.title}
                      <Plus
                        aria-hidden
                        strokeWidth={1.4}
                        className={`h-7 w-7 shrink-0 transition-transform duration-500 ${open ? "rotate-45" : ""}`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`part-${index}`}
                    inert={!open}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[38rem] pb-6 text-[16px] leading-relaxed text-[#4B5262] lg:pl-4 lg:text-[17px]">
                        {part.text}{" "}
                        <Link href={part.href} className="whitespace-nowrap text-[#0A2FE9] underline underline-offset-4">
                          See {part.title.toLowerCase()}
                        </Link>
                      </p>
                      <div className="relative mb-7 aspect-[4/3] overflow-hidden rounded-2xl lg:hidden">
                        <Image src={part.image} alt="" fill sizes="100vw" className="object-cover" />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="relative hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] max-h-[74svh] w-full overflow-hidden rounded-3xl bg-[#0B1118]">
              {parts.map((part, index) => (
                <Image
                  key={part.title}
                  src={part.image}
                  alt=""
                  fill
                  sizes="600px"
                  className={`object-cover transition-[opacity,scale,clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    active === index
                      ? "z-10 scale-100 opacity-100 [clip-path:inset(0)]"
                      : "scale-110 opacity-0 [clip-path:inset(45%_0)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
