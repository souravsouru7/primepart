import Image from "next/image";

const files = {
  word: { src: "/images/primepart/logo.webp", width: 620, height: 100 },
  tagline: { src: "/images/primepart/logo-tagline.webp", width: 870, height: 207 },
  mark: { src: "/images/primepart/logo-mark.webp", width: 140, height: 188 },
};

/** The company logo from the brochure. White lettering: dark backgrounds only. */
export default function Logo({
  variant = "word",
  className = "",
}: {
  variant?: keyof typeof files;
  className?: string;
}) {
  return (
    <Image
      {...files[variant]}
      alt={variant === "tagline" ? "PrimePart, quality at your doorstep" : "PrimePart"}
      loading="eager"
      className={className}
    />
  );
}
