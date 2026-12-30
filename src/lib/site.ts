/** Company details, as printed in the PrimePart brochure. */
export const site = {
  name: "PRIMEPART INDUSTRIES Pvt Ltd",
  phone: { label: "+91 95796 39978", href: "tel:+919579639978" },
  phoneAlt: { label: "+91 70281 21907", href: "tel:+917028121907" },
  email: {
    label: "primepart.official@gmail.com",
    href: "mailto:primepart.official@gmail.com",
  },
  office: "Flat No. 207, Tulsi Vihar, Jaitala Road, Nagpur 440016",
  registered:
    "Chinchbhavan, Wardha Road, Nagpur 440025, Maharashtra, India",
  whatsapp: "919579639978",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
