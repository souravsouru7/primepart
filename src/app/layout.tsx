import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteIntro from "@/components/primepart/SiteIntro";
import SmoothScroll from "@/components/primepart/SmoothScroll";
import FloatingActions from "@/components/ui/FloatingActions";
import OverflowAudit from "@/components/primepart/OverflowAudit";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PrimePart Industries — Complete Hydraulic Solutions",
  description:
    "PRIMEPART INDUSTRIES Pvt Ltd supplies, manufactures, engineers, and services hydraulic components and systems for industrial clients.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      // The script below adds "intro-skip" to this tag before React starts.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Decides before first paint whether the intro runs, so repeat
            visits and reduced-motion users never see it flash. Until then any
            scroll, tap or key press skips it, even while the page loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var r=document.documentElement,skip=function(){r.classList.add('intro-skip')};try{if(sessionStorage.getItem('primepart:intro-seen')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)return skip()}catch(e){}['wheel','pointerdown','keydown'].forEach(function(n){addEventListener(n,skip,{once:true,passive:true})})})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        <SiteIntro />
        {children}
        <FloatingActions />
        <OverflowAudit />
      </body>
    </html>
  );
}
