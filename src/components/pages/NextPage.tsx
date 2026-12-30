import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

type NextPageProps = {
  /** Pre-filled WhatsApp message for this page. */
  message: string;
  prompt: string;
  next: { label: string; href: string; image: string };
};

/** Every page ends with a way to enquire and a door to the next page. */
export default function NextPage({ message, prompt, next }: NextPageProps) {
  return (
    <section className="grid bg-[#0A161F] text-white lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:py-28 xl:px-16">
        <h2 className="max-w-[34rem] text-[clamp(1.7rem,3vw,3rem)] font-light leading-[1.12] tracking-[-0.045em]">{prompt}</h2>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#F7B500] px-7 text-[16px] font-semibold text-[#15100A] transition-colors duration-300 hover:bg-[#FFC72C]"
          >
            <MessageCircle aria-hidden className="h-[18px] w-[18px]" />
            Ask on WhatsApp
          </a>
          <a
            href={site.phone.href}
            className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-white/25 px-7 text-[16px] transition-colors duration-300 hover:border-[#F7B500] hover:text-[#F7B500]"
          >
            <Phone aria-hidden className="h-[18px] w-[18px]" />
            {site.phone.label}
          </a>
        </div>
      </div>
      <Link href={next.href} className="group relative flex min-h-[320px] items-end overflow-hidden lg:min-h-[460px]">
        <Image
          src={next.image}
          alt=""
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none"
        />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,16,0.15),rgba(7,11,16,0.88))]" />
        <span className="relative flex w-full items-end justify-between gap-6 p-6 sm:p-10">
          <span>
            <span className="block text-[15px] text-white/75">Next</span>
            <span className="mt-1 block text-[clamp(2rem,4.6vw,4.4rem)] font-light uppercase leading-none tracking-[-0.055em] transition-colors duration-300 group-hover:text-[#F7B500]">
              {next.label}
            </span>
          </span>
          <ArrowRight aria-hidden strokeWidth={1.3} className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:translate-x-2" />
        </span>
      </Link>
    </section>
  );
}
