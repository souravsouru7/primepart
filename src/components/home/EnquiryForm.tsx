"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", required: true },
  { name: "company", label: "Company", type: "text", autoComplete: "organization", required: false },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: false },
];

const input =
  "peer w-full border-b border-white/25 bg-transparent pb-3 pt-7 text-[17px] text-white placeholder:text-transparent transition-colors focus:border-[#F7B500] focus:outline-none!";
const label =
  "pointer-events-none absolute left-0 top-1 text-[13px] text-white/65 transition-all duration-200 peer-placeholder-shown:top-7 peer-placeholder-shown:text-[17px] peer-focus:top-1 peer-focus:text-[13px] peer-focus:text-[#FFC72C]";

/** Hands the enquiry to WhatsApp; nothing is stored or sent by the site. */
export default function EnquiryForm() {
  const [link, setLink] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) ?? "").trim();
    const lines = ["Hello PrimePart, I have an enquiry.", "", `Name: ${read("name")}`];
    if (read("company")) lines.push(`Company: ${read("company")}`);
    if (read("email")) lines.push(`Email: ${read("email")}`);
    lines.push("", read("message"));
    const url = whatsappLink(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    setLink(url);
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="grid gap-6">
        {fields.map((field) => (
          <div key={field.name} className="relative">
            <input
              id={`enquiry-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required={field.required}
              placeholder=" "
              className={input}
            />
            <label htmlFor={`enquiry-${field.name}`} className={label}>
              {field.label}
              {field.required ? "" : " (optional)"}
            </label>
          </div>
        ))}
        <div className="relative">
          <textarea id="enquiry-message" name="message" rows={3} required placeholder=" " className={`${input} resize-y`} />
          <label htmlFor="enquiry-message" className={label}>
            Part numbers or what you need
          </label>
        </div>
      </div>

      <div className="relative mt-10">
        {/* The page's pressure line ends here, at the button */}
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-1/2 right-full h-[200vh] w-[100vw] border-b-2 border-[#F7B500] motion-reduce:hidden"
        />
        <button
          type="submit"
          className="group relative flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#F7B500] text-[16px] font-semibold text-[#15100A] transition-colors duration-300 hover:bg-[#FFC72C]"
        >
          Send enquiry on WhatsApp
          <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

      <p role="status" className="mt-4 min-h-[3em] text-[14.5px] leading-relaxed text-white/75">
        {link ? (
          <>
            WhatsApp should now be open with your enquiry. Press Send there to
            finish. Nothing opened?{" "}
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-[#FFC72C] underline underline-offset-4">
              Open WhatsApp
            </a>{" "}
            or call {site.phone.label}.
          </>
        ) : null}
      </p>
    </form>
  );
}
