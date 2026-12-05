
import { Compass } from "lucide-react";

const EXPERIENCE_HEADER = {
  eyebrow: "The Art of Travelling",

  title: {
    lineOne: "Not just places.",
    lineTwo: "Beautiful ways to explore.",
  },

  description:
    "A mountain journey is made of more than the destination. Think winding roads, quiet escapes, local flavours and moments that make you fall in love with the mountains.",
};

export default function TravelExperiencesHeader() {
  return (
    <div className="mb-12 flex flex-col gap-7 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-[760px]">
        {/* Eyebrow */}
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06]">
            <Compass className="h-4 w-4 text-[#D0B17A]" />
          </span>

          <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#D0B17A] sm:text-[11px]">
            {EXPERIENCE_HEADER.eyebrow}
          </span>

          <span className="h-px w-10 bg-[#D0B17A]/60" />
        </div>

        {/* Heading */}
        <h2
          id="travel-experiences-heading"
          className="font-serif text-[clamp(2.8rem,5.4vw,5.3rem)] font-medium leading-[0.98] tracking-[-0.055em] text-[#FAF8F2]"
        >
          {EXPERIENCE_HEADER.title.lineOne}
          <br />

          <span className="text-[#D0B17A]">
            {EXPERIENCE_HEADER.title.lineTwo}
          </span>
        </h2>

        {/* Description */}
        <p className="mt-6 max-w-[590px] text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
          {EXPERIENCE_HEADER.description}
        </p>
      </div>

      <div className="hidden shrink-0 pb-2 lg:block">
        <span className="font-serif text-6xl italic text-white/[0.08]">
          Explore.
        </span>
      </div>
    </div>
  );
}
