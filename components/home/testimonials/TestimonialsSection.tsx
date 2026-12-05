
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import TestimonialsHeader from "./TestimonialsHeader";
import TestimonialsGrid from "./TestimonialsGrid";

export interface HomeTestimonial {
  _id: string;
  name: string;
  designation?: string;
  location?: string;
  image: string;
  rating: number;
  review: string;
  trip?: string;
  featured: boolean;
  order: number;
  active: boolean;
}

interface TestimonialsSectionProps {
  testimonials: HomeTestimonial[];
}

export default function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const visibleTestimonials = testimonials.filter(
    (item) => item.active && item.featured
  );

  if (visibleTestimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#FAF9F5] py-20 sm:py-24 lg:py-32"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-20 h-[420px] w-[420px] rounded-full border border-[#183D32]/[0.05]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-36 h-[280px] w-[280px] rounded-full border border-[#183D32]/[0.05]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#B18A50]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <TestimonialsHeader />

        {/* Testimonials */}
        <div className="mt-12 sm:mt-14 lg:mt-16">
          <TestimonialsGrid testimonials={visibleTestimonials} />
        </div>

        {/* View all */}
        <div className="mt-12 flex justify-center sm:mt-16">
          <Link
            href="/testimonials"
            className="group inline-flex items-center gap-4 border-b border-[#B18A50] pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#183D32] transition-colors duration-300 hover:text-[#477B61] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#477B61]/20"
          >
            Discover more stories

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#183D32] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#B18A50]">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>

        {/* Closing editorial line */}
        <div className="mt-16 flex items-center justify-center gap-4 sm:mt-20">
          <span className="h-px w-10 bg-[#183D32]/15" />

          <p className="font-serif text-sm italic text-[#183D32]/55 sm:text-base">
            Your story could be the next one.
          </p>

          <span className="h-px w-10 bg-[#183D32]/15" />
        </div>
      </div>
    </section>
  );
}
