import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import Reveal from "@/components/primepart/Reveal";
import { site, whatsappLink } from "@/lib/site";
import { ctaImage } from "./about-data";

export default function AboutCta() {
  return (
    <section id="talk" className="bg-[#0A161F] text-white">
      <div className="mx-auto grid w-full max-w-[1500px] items-center gap-10 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16 lg:py-24 xl:px-10">
        <Reveal>
          <h2 className="font-[family-name:var(--font-wide)] text-[clamp(1.8rem,4.6vw,4.4rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">
            Not just a{" "}
            <span className="font-[family-name:var(--font-serif)] font-medium italic tracking-[-0.01em] text-[#FDD144] sm:block">
              supplier of parts
            </span>
          </h2>
          <p className="mt-6 max-w-[36rem] text-[17px] leading-relaxed text-white/75">
            Send us your part numbers, drawings, or a description of your
            application. For urgent breakdowns, call us directly so we can
            prioritise your request.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.phone.href}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#FEC447] px-6 py-3.5 text-[15px] font-bold text-[#1B1403] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Phone className="h-[18px] w-[18px]" />
              Call {site.phone.label}
            </a>
            <a
              href={whatsappLink("Hello PrimePart, I have a hydraulic requirement.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-white/25 bg-white/[0.04] px-6 py-3 text-[15px] font-bold transition-colors duration-300 hover:border-[#FDD144]/60 hover:text-[#FDD144]"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
              WhatsApp us
            </a>
          </div>
        </Reveal>
        <div className="relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-full border-[6px] border-[#FEC447]">
          <Image
            src={ctaImage}
            alt="Two technicians inspecting a hydraulic pump together"
            fill
            sizes="(max-width: 1023px) 90vw, 420px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
