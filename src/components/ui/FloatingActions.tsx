"use client";

import { useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { MailIcon, WhatsAppIcon } from "@/components/primepart/SocialIcons";
import { getLenis } from "@/components/primepart/SmoothScroll";
import { site, whatsappLink } from "@/lib/site";
import { useMedia, useReduced } from "./useMedia";

const button =
  "flex h-11 w-11 xl:h-12 xl:w-12 items-center justify-center rounded-full bg-[#189088] text-white shadow-[0_6px_20px_rgba(7,11,16,0.35)] transition-colors duration-300 hover:bg-[#F7B500] hover:text-[#15100A]";

/** Call, WhatsApp, email and back-to-top, on every page. */
export default function FloatingActions() {
  const reduced = useReduced();
  const touch = useMedia("(pointer: coarse)");
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > window.innerHeight * 0.8));

  // Phones open their mail app; computers open Gmail in a new tab.
  const mail = touch
    ? site.email.href
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email.label)}`;

  const toTop = () => {
    const lenis = getLenis();
    if (lenis && !reduced) lenis.scrollTo(0, { duration: 1 });
    else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <aside
      aria-label="Quick contact"
      className="home-late fixed bottom-20 right-2 sm:right-3 z-[70] grid gap-2.5 xl:bottom-auto xl:top-1/2 xl:-translate-y-1/2"
    >
      <a href={site.phone.href} aria-label={`Call ${site.phone.label}`} title={`Call ${site.phone.label}`} className={button}>
        <Phone aria-hidden className="h-5 w-5" fill="currentColor" strokeWidth={0} />
      </a>
      <a
        href={whatsappLink("Hello PrimePart, I have an enquiry.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp us"
        className={button}
      >
        <WhatsAppIcon className="h-[22px] w-[22px]" />
      </a>
      <a
        href={mail}
        target={touch ? undefined : "_blank"}
        rel="noopener noreferrer"
        aria-label={`Email ${site.email.label}`}
        title="Email us"
        className={button}
      >
        <MailIcon className="h-5 w-5" />
      </a>
      <button
        type="button"
        onClick={toTop}
        inert={!scrolled}
        aria-label="Back to top"
        title="Back to top"
        className={`${button} transition-[opacity,scale,color,background-color,border-color]! ${scrolled ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
      >
        <ArrowUp aria-hidden className="h-5 w-5" strokeWidth={1.8} />
      </button>
    </aside>
  );
}
