"use client";

import Image from "next/image";
import Logo from "@/components/ui/Logo";
import { MailIcon, WhatsAppIcon } from "@/components/primepart/SocialIcons";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import { getLenis } from "@/components/primepart/SmoothScroll";
import { site, whatsappLink } from "@/lib/site";
import { useReduced } from "./useMedia";

const items = [
  { label: "Home", href: "/" },
  { label: "Components", href: "/components" },
  { label: "Power Packs", href: "/power-packs" },
  { label: "Engineering", href: "/engineering" },
  { label: "Service", href: "/service" },
  { label: "Brands", href: "/brands" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Pages shown as photo tiles in the phone and tablet menu. */
const photos: Record<string, { src: string; focus: string }> = {
  "/components": { src: "/images/primepart/home/hero-cylinder.webp", focus: "object-center" },
  "/power-packs": { src: "/images/primepart/power-packs/unit-cut.webp", focus: "object-[50%_40%]" },
  "/engineering": { src: "/images/primepart/home/piston-rod.webp", focus: "object-center" },
  "/service": { src: "/images/primepart/home/service-maintenance.webp", focus: "object-center" },
};
const tiles = items.filter((item) => photos[item.href]);
const links = items.filter((item) => !photos[item.href]);

const ease = [0.76, 0, 0.18, 1] as const;
const round =
  "flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#189088] text-white transition-colors duration-300 active:bg-[#189088]";

const glass = "border border-white/10 bg-[#0B1118]/92";

export default function PillNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduced = useReduced();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    panelRef.current?.querySelector("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle?.focus();
      }
      if (event.key !== "Tab") return;
      const stops = [
        toggle,
        ...(panelRef.current?.querySelectorAll<HTMLElement>("a") ?? []),
      ];
      const last = stops[stops.length - 1];
      if (event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        toggle?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      getLenis()?.start();
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, [open]);

  return (
    <header className="home-late pointer-events-none fixed inset-x-0 top-0 z-[80]">
      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id="site-menu"
            data-lenis-prevent
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: reduced ? 0.2 : 0.5, ease }}
            className="pointer-events-auto fixed inset-0 flex h-[100dvh] flex-col gap-5 overflow-y-auto overscroll-contain bg-[#070B10] px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[76px] sm:px-6 xl:hidden"
          >
            <ul className="grid min-h-[300px] flex-1 grid-cols-2 grid-rows-[1.25fr_1fr] gap-2 sm:gap-3">
              {tiles.map((item, index) => {
                const isActive = pathname === item.href;
                const photo = photos[item.href];
                return (
                  <motion.li
                    key={item.href}
                    initial={reduced ? false : { clipPath: "inset(100% 0% 0% 0% round 16px)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
                    transition={{ delay: 0.16 + index * 0.06, duration: 0.6, ease }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="group relative flex h-full items-end overflow-hidden rounded-2xl bg-[#0B1118] p-4 focus-visible:-outline-offset-4"
                    >
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        sizes="50vw"
                        className={`object-cover transition-transform duration-500 group-active:scale-105 ${photo.focus}`}
                      />
                      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,16,0)_35%,rgba(7,11,16,0.9)_100%)]" />
                      {isActive ? (
                        <span className="absolute inset-0 rounded-2xl border-2 border-[#F7B500]" />
                      ) : null}
                      <span
                        className={`relative text-[clamp(1.05rem,5vw,1.9rem)] font-medium leading-tight tracking-[-0.025em] ${
                          isActive ? "text-[#F7B500]" : "text-white"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0"
            >
              <ul className="grid grid-cols-2 gap-x-6 px-1">
                {links.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href} className="border-b border-white/12">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={`flex min-h-14 items-center text-[clamp(1.05rem,5vw,1.5rem)] tracking-[-0.02em] transition-colors active:text-[#F7B500] ${
                          isActive ? "text-[#F7B500]" : "text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 flex gap-2">
                <a
                  href={site.phone.href}
                  aria-label={`Call ${site.phone.label}`}
                  className="flex h-14 min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#189088] px-2 text-[clamp(0.875rem,4.3vw,1.0625rem)] font-semibold tabular-nums text-white transition-colors duration-300 active:bg-[#137A73]"
                >
                  <Phone aria-hidden className="h-[18px] w-[18px] shrink-0" fill="currentColor" strokeWidth={0} />
                  {site.phone.label}
                </a>
                <a
                  href={whatsappLink("Hello PrimePart, I have an enquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className={round}
                >
                  <WhatsAppIcon className="h-[22px] w-[22px]" />
                </a>
                <a href={site.email.href} aria-label={`Email ${site.email.label}`} className={round}>
                  <MailIcon className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="relative flex w-full items-center justify-between gap-3 px-4 pt-4 sm:px-6 lg:pt-5 xl:px-10">
        <Link
          href="/"
          aria-label="PrimePart home"
          onClick={() => setOpen(false)}
          className={`pointer-events-auto flex h-11 items-center rounded-full px-4 ${glass}`}
        >
          <Logo className="h-auto w-[124px]" />
        </Link>

        <motion.nav
          layoutRoot
          aria-label="Main"
          className={`pointer-events-auto hidden h-11 items-center rounded-full p-1 xl:flex ${glass}`}
        >
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex h-full items-center rounded-full px-3.5 text-[13.5px] font-medium transition-colors duration-300 2xl:px-[18px] ${
                  isActive ? "text-[#15100A]" : "text-white/80 hover:text-white"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="pill-highlight"
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#F7B500]"
                  />
                ) : null}
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </motion.nav>

        <div className="pointer-events-auto flex items-center gap-2">
          <Link
            href="/contact#quick-enquiry"
            className="group hidden h-11 items-center gap-2 rounded-full bg-[#F7B500] px-5 text-[13.5px] font-semibold text-[#15100A] transition-colors duration-300 hover:bg-[#FFC72C] sm:flex"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
            className={`flex h-11 w-11 items-center justify-center rounded-full text-white xl:hidden ${glass}`}
          >
            <span aria-hidden className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-[1px] h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                  open ? "translate-y-1 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-[1px] left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                  open ? "-translate-y-1 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
