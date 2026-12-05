
import StoryContent from "./StoryContent";
import StoryImage from "./StoryImage";
import { STORY } from "./storyData";

export default function StorySection() {
  return (
    <section
      aria-labelledby="story-section-heading"
      className="relative isolate overflow-hidden bg-[#FAF8F2] py-24 sm:py-28 lg:py-36"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-20 -z-10 h-[350px] w-[350px] rounded-full bg-[#173D32]/[0.035] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#D0B17A]/[0.10] blur-3xl"
      />

      {/* Editorial top line */}
      <div className="absolute left-0 top-20 hidden h-px w-24 bg-[#D0B17A]/70 lg:block" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-9 lg:px-16">
        {/* Main story layout */}
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_0.95fr] lg:gap-20 xl:gap-28">
          <StoryContent />

          <div className="pb-8 pt-4 sm:pb-10">
            <StoryImage />
          </div>
        </div>

        {/* Brand values / descriptive highlights */}
        <div className="mt-24 border-t border-[#173D32]/15 pt-9 sm:mt-32 sm:pt-11">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#A18452] sm:text-[10px]">
              What makes a journey meaningful
            </p>

            <span className="hidden h-px flex-1 bg-[#173D32]/10 sm:block" />

            <p className="font-serif text-sm italic text-[#173D32]/55">
              The Shabnam way of travelling
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-5">
            {STORY.stats.map((item, index) => (
              <div
                key={item.label}
                className={[
                  "relative flex items-center gap-4 sm:justify-center sm:gap-5",
                  index < STORY.stats.length - 1
                    ? "border-b border-[#173D32]/10 pb-6 sm:border-b-0 sm:border-r sm:pb-0"
                    : "",
                ].join(" ")}
              >
                <span className="font-serif text-[30px] leading-none text-[#D0B17A] sm:text-[36px]">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="font-serif text-[22px] leading-tight text-[#173D32] sm:text-[25px]">
                    {item.value}
                  </h3>

                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#344C42]/60">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
