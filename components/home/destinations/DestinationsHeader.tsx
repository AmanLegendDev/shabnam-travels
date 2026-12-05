
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";

import { DESTINATIONS_SECTION } from "./destinationsData";

export default function DestinationsHeader() {
  return (
    <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-[760px]">
        {/* Eyebrow */}
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#173D32]/15 bg-white">
            <Compass className="h-4 w-4 text-[#A18452]" />
          </span>

          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A18452] sm:text-[11px]">
            {DESTINATIONS_SECTION.eyebrow}
          </span>

          <span className="h-px w-10 bg-[#D0B17A]" />
        </div>

        {/* Heading */}
        <h2
          id="destinations-heading"
          className="font-serif text-[clamp(2.8rem,5.4vw,5.3rem)] font-medium leading-[0.98] tracking-[-0.055em] text-[#173D32]"
        >
          {DESTINATIONS_SECTION.title.lineOne}
          <br />

          <span className="text-[#A18452]">
            {DESTINATIONS_SECTION.title.lineTwo}
          </span>
        </h2>

        {/* Description */}
        <p className="mt-6 max-w-[570px] text-[14px] leading-7 text-[#344C42]/70 sm:text-base sm:leading-8">
          {DESTINATIONS_SECTION.description}
        </p>
      </div>

      {/* Explore CTA */}
      <div className="shrink-0 lg:pb-2">
        <Link
          href={DESTINATIONS_SECTION.exploreHref}
          className="group inline-flex items-center gap-4 rounded-full border border-[#173D32]/15 bg-white/70 py-2 pl-5 pr-2 text-[13px] font-semibold text-[#173D32] transition-all duration-300 hover:border-[#173D32] hover:bg-[#173D32] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#173D32]/20"
        >
          {DESTINATIONS_SECTION.exploreLabel}

          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173D32] text-white transition-all duration-300 group-hover:bg-[#D0B17A] group-hover:text-[#173D32]">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}
