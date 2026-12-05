
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Quote, Star } from "lucide-react";

import type { HomeTestimonial } from "./TestimonialsSection";

interface TestimonialsGridProps {
  testimonials: HomeTestimonial[];
}

export default function TestimonialsGrid({
  testimonials,
}: TestimonialsGridProps) {
  const visibleTestimonials = testimonials
    .filter((item) => item.active && item.featured)
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);

  if (visibleTestimonials.length === 0) return null;

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {visibleTestimonials.map((testimonial, index) => (
        <motion.article
          key={testimonial._id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.65,
            delay: index * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group relative flex min-h-[410px] flex-col overflow-hidden border border-[#183D32]/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(24,61,50,0.09)] sm:p-8"
        >
          {/* Top details */}
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#183D32]/[0.06] transition-colors duration-300 group-hover:bg-[#183D32]">
              <Quote
                size={21}
                strokeWidth={1.4}
                className="text-[#477B61] transition-colors duration-300 group-hover:text-[#D0B17A]"
              />
            </div>

            <div className="flex items-center gap-1 pt-2">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  size={13}
                  strokeWidth={1.3}
                  fill={
                    starIndex < testimonial.rating
                      ? "currentColor"
                      : "none"
                  }
                  className={
                    starIndex < testimonial.rating
                      ? "text-[#B18A50]"
                      : "text-[#183D32]/15"
                  }
                />
              ))}
            </div>
          </div>

          {/* Review */}
          <p className="mt-8 flex-1 font-serif text-xl leading-[1.65] tracking-[-0.015em] text-[#183D32] sm:text-[22px]">
            “{testimonial.review}”
          </p>

          {/* Trip */}
          {testimonial.trip && (
            <div className="mb-6 mt-7 border-l-2 border-[#B18A50] pl-4">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#477B61]">
                The Journey
              </p>

              <p className="mt-1.5 text-sm text-[#183D32]/65">
                {testimonial.trip}
              </p>
            </div>
          )}

          {/* Traveller information */}
          <div className="flex items-center gap-4 border-t border-[#183D32]/10 pt-5">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#183D32]/10">
              {testimonial.image ? (
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              ) : (
                <span className="font-serif text-lg text-[#183D32]">
                  {testimonial.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-[#183D32]">
                {testimonial.name}
              </h3>

              {(testimonial.designation || testimonial.location) && (
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#183D32]/50">
                  {testimonial.designation && (
                    <span>{testimonial.designation}</span>
                  )}

                  {testimonial.designation && testimonial.location && (
                    <span className="text-[#B18A50]">•</span>
                  )}

                  {testimonial.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} className="text-[#477B61]" />
                      {testimonial.location}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bottom gold accent */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B18A50] transition-all duration-500 group-hover:w-full"
          />
        </motion.article>
      ))}
    </div>
  );
}
