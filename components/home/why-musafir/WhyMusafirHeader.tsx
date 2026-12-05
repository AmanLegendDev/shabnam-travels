
export default function WhyMusafirHeader() {
  return (
    <div className="lg:sticky lg:top-28">
      {/* Eyebrow */}
      <div className="mb-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-px w-10 bg-[#D0B17A]"
        />

        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D0B17A]">
          The Shabnam Difference
        </span>
      </div>

      {/* Heading */}
      <h2
        id="why-shabnam-heading"
        className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
      >
        More than a trip.
        <br />
        <span className="italic text-[#D0B17A]">
          A personal journey.
        </span>
      </h2>

      {/* Supporting copy */}
      <p className="mt-7 max-w-lg text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
        The best journeys are not just about where you go. They are about
        how you experience every moment along the way. We bring local
        knowledge, thoughtful planning and personal attention to your
        Himalayan escape.
      </p>

      {/* Brand statement */}
      <div className="mt-10 border-l border-[#B18A50] pl-5">
        <p className="max-w-md font-serif text-lg leading-8 text-white/90 sm:text-xl">
          “Travel at your own pace. Discover the mountains your own way.”
        </p>
      </div>
    </div>
  );
}
