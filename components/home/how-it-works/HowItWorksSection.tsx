
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import HowItWorksGrid from "./HowItWorksGrid";

export default function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-[#FAF9F5] py-24 sm:py-28 lg:py-32"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#477B61]/[0.06] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#B18A50]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#B18A50]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#477B61] sm:text-[11px]">
              The Journey Begins
            </p>

            <span className="h-px w-8 bg-[#B18A50]" />
          </div>

          <h2
            id="how-it-works-heading"
            className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-[#183D32] sm:text-5xl lg:text-6xl"
          >
            From the first hello
            <span className="block text-[#477B61]">
              to the open road.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#183D32]/65 sm:text-base sm:leading-8">
            A memorable journey starts with a simple conversation.
            Share your travel ideas with us, and we&apos;ll help you
            bring them to life, one thoughtful step at a time.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <HowItWorksGrid />
        </div>

        {/* WhatsApp contact CTA */}
        <div className="mt-20 border-t border-[#183D32]/10 pt-9 sm:mt-24 sm:pt-10">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-serif text-2xl font-medium tracking-tight text-[#183D32] sm:text-3xl">
                Have a journey in mind?
              </p>

              <p className="mt-2 text-sm leading-6 text-[#183D32]/60">
                Let&apos;s talk about it. We&apos;re just a message away.
              </p>
            </div>

            <Link
              href="https://wa.me/918580950572?text=Hello%20Shabnam%20Travels%2C%20I%27d%20like%20to%20plan%20a%20trip."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#183D32] py-3 pl-5 pr-3 text-sm font-semibold text-[#FAF9F5] transition-all duration-300 hover:bg-[#477B61] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B18A50]"
            >
              <MessageCircle
                size={17}
                aria-hidden="true"
                className="text-[#D0B17A]"
              />

              Talk to Our Team

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
