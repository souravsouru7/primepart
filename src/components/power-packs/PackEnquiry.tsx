"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const field =
  "ml-[0.22em] mr-[0.22em] inline-block border-b border-white/40 bg-transparent text-[#FFC72C] placeholder:text-white/40 transition-colors hover:border-white focus:border-[#F7B500] focus:outline-none!";

/** The enquiry as one sentence; it opens WhatsApp with the text filled in. */
export default function PackEnquiry() {
  const [link, setLink] = useState<string | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) ?? "").trim();
    const url = whatsappLink(
      [
        "Hello PrimePart, I need a hydraulic power pack.",
        "",
        `For: ${read("machine")}`,
        `Pressure: ${read("pressure") || "not sure yet"}`,
        `Flow: ${read("flow") || "not sure yet"}`,
        `Duty: ${read("duty")}`,
      ].join("\n"),
    );
    window.open(url, "_blank", "noopener,noreferrer");
    setLink(url);
  };

  return (
    <section id="enquiry" className="bg-[#0A161F] px-6 py-24 text-white sm:px-10 lg:py-44 xl:px-[5vw]">
      <h2 className="sr-only">Power pack enquiry</h2>
      <form onSubmit={submit}>
        <p className="max-w-[23em] text-[clamp(1.65rem,4.1vw,4.6rem)] font-light leading-[1.5] tracking-[-0.045em]">
          I need a power pack for
          <input name="machine" required aria-label="Machine or application" placeholder="my machine" className={`${field} w-[7.2em] max-w-full`} />
          at
          <input name="pressure" aria-label="Pressure" placeholder="pressure" className={`${field} w-[4.6em]`} />
          and
          <input name="flow" aria-label="Flow" placeholder="flow" className={`${field} mr-0! w-[3.4em]`} />
          , running
          <select name="duty" aria-label="Duty cycle" defaultValue="continuous" className={`${field} w-[6.2em] cursor-pointer [&>option]:bg-[#0B1118] [&>option]:text-[18px]`}>
            <option value="continuous">continuous</option>
            <option value="intermittent">intermittent</option>
            <option value="peak-load">peak-load</option>
          </select>
          duty.
        </p>
        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center lg:mt-16">
          <button type="submit" className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#F7B500] px-8 text-[16px] font-semibold text-[#15100A] transition-colors duration-300 hover:bg-[#FFC72C]">
            Send on WhatsApp
            <ArrowRight aria-hidden className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <p className="text-[16px] text-white/75">
            or call{" "}
            <a href={site.phone.href} className="text-white underline decoration-[#F7B500] underline-offset-[6px] hover:text-[#F7B500]">{site.phone.label}</a>
          </p>
        </div>
        <p role="status" className="mt-5 min-h-[3em] max-w-[36rem] text-[15px] leading-relaxed text-white/75">
          {link ? (
            <>
              WhatsApp should now be open. Press Send there to finish. Nothing opened?{" "}
              <a href={link} target="_blank" rel="noopener noreferrer" className="text-[#FFC72C] underline underline-offset-4">Open WhatsApp</a>
            </>
          ) : null}
        </p>
      </form>
    </section>
  );
}
