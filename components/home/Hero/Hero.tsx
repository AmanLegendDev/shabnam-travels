
import Image from "next/image";

import HeroContent from "./HeroContent";
import HeroDestinationRail from "./HeroDestinationRail";
import HeroTrustBar from "./HeroTrustBar";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[850px] overflow-hidden bg-[#102D24] sm:min-h-[900px] lg:min-h-[100svh]"
    >
      {/* Cinematic Himalayan background */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero/himalayan-hero.webp"
          alt="A winding mountain road overlooking a beautiful Himalayan valley at sunrise"
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-[58%_center] sm:object-center"
        />
      </div>

      {/* Deep forest green cinematic overlays */}
      <div className="absolute inset-0 -z-10 bg-[#102D24]/35" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102D24]/95 via-[#102D24]/75 to-[#102D24]/10" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102D24] via-[#102D24]/35 to-[#102D24]/15" />

      {/* Subtle editorial framing */}
      <div className="pointer-events-none absolute inset-x-5 top-28 hidden border-t border-white/15 sm:block lg:inset-x-10" />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-[850px] max-w-[1600px] flex-col justify-center px-5 pb-[270px] pt-32 sm:min-h-[900px] sm:px-9 sm:pb-[290px] lg:min-h-[100svh] lg:px-16 lg:pb-[260px] lg:pt-36">
        <HeroContent />
      </div>

      {/* Destination cards — implemented in Batch 2 */}
      <HeroDestinationRail />

      {/* Bottom travel highlights — implemented in Batch 2 */}
      <HeroTrustBar />

      {/* Small editorial location marker */}
      <div className="pointer-events-none absolute right-8 top-32 z-10 hidden items-center gap-3 text-white/65 xl:flex">
        <span className="h-px w-8 bg-[#D0B17A]" />
        <span className="text-[9px] font-semibold uppercase tracking-[0.28em]">
          The Himalayas · India
        </span>
      </div>
    </section>
  );
}
