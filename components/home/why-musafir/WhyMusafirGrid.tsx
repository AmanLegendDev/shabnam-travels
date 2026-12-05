
import {
  Compass,
  Heart,
  Map,
  Sparkles,
} from "lucide-react";

const REASONS = [
  {
    number: "01",
    icon: Compass,
    title: "Local Expertise",
    description:
      "Our local Himalayan knowledge helps you discover the right places, experiences and routes with confidence.",
  },
  {
    number: "02",
    icon: Map,
    title: "Journeys Made for You",
    description:
      "Every trip can be shaped around your interests, travel style, pace and the moments you want to experience.",
  },
  {
    number: "03",
    icon: Heart,
    title: "Transparent Pricing",
    description:
      "Clear, upfront pricing and thoughtfully planned inclusions, so you know what your journey covers before you travel.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Care Throughout",
    description:
      "From carefully selected stays to support during your trip, we are here to help make your Himalayan journey more comfortable.",
  },
] as const;

export default function WhyMusafirGrid() {
  return (
    <div className="grid border-t border-white/10 sm:grid-cols-2 sm:border-l sm:border-t-0">
      {REASONS.map((reason, index) => {
        const Icon = reason.icon;

        return (
          <article
            key={reason.number}
            className={[
              "group relative p-6 sm:p-7 lg:p-8",
              index % 2 === 0
                ? "sm:border-r sm:border-white/10"
                : "",
              index < 2
                ? "sm:border-b sm:border-white/10"
                : "",
              "transition-colors duration-500 hover:bg-white/[0.035]",
            ].join(" ")}
          >
            {/* Number and icon */}
            <div className="flex items-start justify-between">
              <span className="font-serif text-3xl font-light text-white/20 transition-colors duration-300 group-hover:text-[#D0B17A]">
                {reason.number}
              </span>

              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-[#D0B17A] transition-all duration-300 group-hover:border-[#D0B17A]/50 group-hover:bg-[#D0B17A]/10"
              >
                <Icon size={19} strokeWidth={1.4} />
              </span>
            </div>

            {/* Content */}
            <div className="mt-10 sm:mt-12">
              <h3 className="font-serif text-2xl font-medium tracking-[-0.025em] text-white sm:text-[27px]">
                {reason.title}
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
                {reason.description}
              </p>
            </div>

            {/* Accent */}
            <div
              aria-hidden="true"
              className="mt-8 h-px w-9 bg-[#B18A50] transition-all duration-500 group-hover:w-16"
            />
          </article>
        );
      })}
    </div>
  );
}
