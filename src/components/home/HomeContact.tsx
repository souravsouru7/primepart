import Brackets from "@/components/ui/Brackets";
import { site } from "@/lib/site";
import EnquiryForm from "./EnquiryForm";

const link = "transition-colors duration-200 hover:text-[#F7B500]";

export default function HomeContact() {
  return (
    <section id="contact" className="relative overflow-clip bg-[#0A161F] text-white">
      {/* Last stretch of the pressure line, meeting the button's branch */}
      <div className="mx-auto grid w-full max-w-[1600px] gap-14 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-24 lg:py-32 xl:px-16">
        <div id="quick-enquiry" className="relative scroll-mt-28">
          <h2 className="text-[clamp(2.4rem,6vw,6rem)] font-light uppercase leading-none tracking-[-0.055em]">
            <Brackets>Contact</Brackets>
          </h2>
          <div className="mt-8 lg:mt-12">
            <EnquiryForm />
          </div>
        </div>

        <div className="flex flex-col justify-end gap-10 lg:gap-12 lg:pr-24">
          <p className="max-w-[34rem] text-[18px] leading-relaxed text-white/80">
            Send us your part numbers, drawings, or a description of your
            application. For urgent breakdowns, call us directly so we can
            prioritise your request.
          </p>
          <div className="text-[clamp(1.7rem,3.3vw,3.2rem)] font-light leading-[1.25] tracking-[-0.045em]">
            <a href={site.phone.href} className={`block ${link}`}>{site.phone.label}</a>
            <a href={site.phoneAlt.href} className={`block ${link}`}>{site.phoneAlt.label}</a>
            <a href={site.email.href} className={`mt-3 block text-[clamp(1.1rem,1.7vw,1.6rem)] tracking-[-0.02em] text-[#FFC72C] ${link}`}>
              {site.email.label}
            </a>
          </div>
          <dl className="grid gap-7 border-t border-white/15 pt-8 text-[16px] leading-relaxed sm:grid-cols-2">
            <div>
              <dt className="text-white/60">Office</dt>
              <dd className="mt-1.5">{site.office}</dd>
            </div>
            <div>
              <dt className="text-white/60">Registered address</dt>
              <dd className="mt-1.5">{site.registered}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
