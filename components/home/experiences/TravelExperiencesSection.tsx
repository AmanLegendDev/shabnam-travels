
import { ArrowUpRight } from "lucide-react";

import TravelExperiencesHeader from "./TravelExperiencesHeader";
import TravelExperiencesGrid from "./TravelExperiencesGrid";

export default function TravelExperiencesSection() {
  return (
    <section
      id="experiences"
      aria-labelledby="travel-experiences-heading"
      className="relative isolate overflow-hidden bg-[#173D32] py-24 sm:py-28 lg:py-36"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#D0B17A]/[0.09] blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#FAF8F2]/[0.045] blur-[100px]"
      />

      {/* Decorative lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-28 h-px w-20 bg-[#D0B17A]/60 sm:w-36"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-28 right-0 h-px w-20 bg-[#D0B17A]/30 sm:w-36"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <TravelExperiencesHeader />

        <TravelExperiencesGrid />

        {/* Closing note */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-7 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg font-serif text-lg italic text-white/65">
            The best memories are often found along the way.
          </p>

          <span className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#D0B17A]">
            Made for mountain lovers

            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </section>
  );
}
