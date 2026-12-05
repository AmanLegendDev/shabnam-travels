
import WhyMusafirHeader from "./WhyMusafirHeader";
import WhyMusafirGrid from "./WhyMusafirGrid";

export default function WhyMusafirSection() {
  return (
    <section
      id="why-shabnam"
      aria-labelledby="why-shabnam-heading"
      className="relative overflow-hidden bg-[#183D32] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* Ambient background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-[#477B61]/20 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-[#B18A50]/[0.08] blur-[100px]"
      />

      {/* Top border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Intro */}
          <div className="lg:col-span-5">
            <WhyMusafirHeader />
          </div>

          {/* Reasons */}
          <div className="lg:col-span-7">
            <WhyMusafirGrid />
          </div>
        </div>
      </div>
    </section>
  );
}
