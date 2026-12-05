
import Image from "next/image";
import { ArrowUpRight, Mountain } from "lucide-react";

export default function FinalCTAVisual() {
  return (
    <div className="group relative min-h-[380px] overflow-hidden sm:min-h-[480px] lg:min-h-full">
      <Image
        src="/images/hero/himalayan-hero.webp"
        alt="A scenic view of the Himalayan mountains"
        fill
        sizes="(max-width: 1023px) 100vw, 50vw"
        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
      />

      {/* Cinematic overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#183D32] via-[#183D32]/15 to-transparent lg:from-[#183D32]/35 lg:via-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102D24]/65 via-transparent to-[#102D24]/10"
      />

      {/* Editorial label */}
      <div className="absolute bottom-7 right-6 sm:bottom-10 sm:right-10 lg:bottom-12 lg:right-12">
        <div className="flex items-center gap-3 border border-white/20 bg-[#183D32]/45 px-4 py-3 backdrop-blur-md sm:px-5 sm:py-4">
          <Mountain
            size={17}
            strokeWidth={1.4}
            className="text-[#D0B17A]"
            aria-hidden="true"
          />

          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/90 sm:text-[10px]">
            Somewhere in the Himalayas
          </span>

          <ArrowUpRight
            size={15}
            className="text-[#D0B17A]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Champagne accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-1 w-28 bg-[#D0B17A] sm:w-36"
      />
    </div>
  );
}
