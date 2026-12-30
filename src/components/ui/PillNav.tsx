"use client";

import Logo from "@/components/ui/Logo";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { getLenis } from "@/components/primepart/SmoothScroll";
import { site } from "@/lib/site";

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

const glass = "border border-white/10 bg-[#0B1118]/92";

export default function PillNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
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
      const links = [
        toggle,
        ...(panelRef.current?.querySelectorAll<HTMLElement>("a") ?? []),
      ];
      const last = links[links.length - 1];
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto fixed inset-0 flex h-[100dvh] flex-col justify-between overflow-y-auto bg-[#070B10] px-6 pb-8 pt-24 xl:hidden"
          >
            <ul>
              {items.map((item, index) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block py-2 text-[clamp(1.9rem,9vw,3rem)] font-light uppercase leading-tight tracking-[-0.045em] ${
                      pathname === item.href ? "text-[#F7B500]" : "text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <a href={site.phone.href} className="mt-8 text-lg text-white/75">
              {site.phone.label}
            </a>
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
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
