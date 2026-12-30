import Image from "next/image";
import Brackets from "@/components/ui/Brackets";

type PageHeroProps = {
  title: string;
  lead: string;
  image: string;
  /** Which part of the photo to keep in view, e.g. "object-[50%_30%]". */
  focus?: string;
};

/** Photo opens like a valve (CSS, so it starts with the first paint). */
export default function PageHero({ title, lead, image, focus = "object-center" }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[max(560px,86svh)] flex-col justify-end overflow-hidden bg-[#070B10]">
      <div className="page-hero-photo absolute inset-0">
        <Image src={image} alt="" fill preload sizes="100vw" className={`object-cover ${focus}`} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,16,0.55)_0%,rgba(7,11,16,0.1)_35%,rgba(7,11,16,0.92)_100%)]" />
      </div>
      <div className="relative mx-auto grid w-full max-w-[1600px] gap-8 px-6 pb-12 pt-32 sm:px-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-end lg:gap-16 lg:pb-16 xl:px-16">
        <h1 className="text-[clamp(2.5rem,8.2vw,8.5rem)] font-light uppercase leading-none tracking-[-0.055em]">
          <Brackets>{title}</Brackets>
        </h1>
        <p className="max-w-[36rem] text-[17px] leading-relaxed text-white/85 lg:text-[18px]">{lead}</p>
      </div>
    </section>
  );
}
