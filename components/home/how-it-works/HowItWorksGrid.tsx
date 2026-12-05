
import {
  CheckCircle2,
  Compass,
  Map,
  Plane,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Compass,
    title: "Share Your Vision",
    description:
      "Tell us where you want to go, when you plan to travel and what kind of Himalayan experience you're dreaming of.",
  },
  {
    number: "02",
    icon: Map,
    title: "Explore Your Itinerary",
    description:
      "We'll help shape a journey around your preferences, with carefully considered destinations, stays and experiences.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Make It Yours",
    description:
      "Go through the proposed plan, ask questions and finalise the details before confirming your trip.",
  },
  {
    number: "04",
    icon: Plane,
    title: "Enjoy the Journey",
    description:
      "Get ready to discover the mountains, create memories and enjoy your journey with support along the way.",
  },
] as const;

export default function HowItWorksGrid() {
  return (
    <div className="relative">
      {/* Desktop connecting line */}
      <div
        aria-hidden="true"
        className="absolute left-[12.5%] right-[12.5%] top-[29px] hidden h-px bg-[#183D32]/15 lg:block"
      />

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <article
              key={step.number}
              className="group relative px-0 sm:px-4 lg:px-6"
            >
              {/* Mobile vertical connector */}
              {index < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute left-[28px] top-[64px] h-[calc(100%+40px)] w-px bg-[#183D32]/15 sm:hidden"
                />
              )}

              {/* Icon and step number */}
              <div className="relative z-10 flex items-center gap-4 lg:block">
                <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full border border-[#B18A50]/35 bg-[#FAF9F5] text-[#477B61] shadow-[0_8px_30px_rgba(24,61,50,0.06)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#B18A50] group-hover:bg-[#183D32] group-hover:text-[#D0B17A] group-hover:shadow-[0_14px_35px_rgba(24,61,50,0.12)]">
                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <span className="font-serif text-3xl font-light tracking-[-0.03em] text-[#183D32]/40 transition-colors duration-300 group-hover:text-[#B18A50] lg:hidden">
                  {step.number}
                </span>
              </div>

              {/* Step content */}
              <div className="ml-[74px] mt-5 sm:ml-0 sm:mt-7">
                <p className="mb-3 hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B18A50] lg:block">
                  Step {step.number}
                </p>

                <h3 className="font-serif text-2xl font-medium tracking-[-0.025em] text-[#183D32] sm:text-[25px]">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-[260px] text-sm leading-7 text-[#183D32]/65">
                  {step.description}
                </p>

                <div
                  aria-hidden="true"
                  className="mt-6 h-px w-8 bg-[#B18A50]/60 transition-all duration-500 group-hover:w-14"
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
