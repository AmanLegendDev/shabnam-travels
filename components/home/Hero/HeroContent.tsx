
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  MoveRight,
} from "lucide-react";

import { HERO_CONTENT, HERO_STATS } from "./heroData";

export default function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full max-w-[790px]"
    >
      {/* Eyebrow */}
      <div className="mb-7 flex items-center gap-3 sm:mb-9">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D0B17A]/40 bg-[#D0B17A]/10">
          <Compass className="h-4 w-4 text-[#D0B17A]" />
        </span>

        <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-white/80 sm:text-[11px] sm:tracking-[0.34em]">
          {HERO_CONTENT.eyebrow}
        </span>

        <span className="h-px w-9 bg-[#D0B17A]/70 sm:w-14" />
      </div>

      {/* Editorial heading */}
      <h1
        id="hero-heading"
        className="max-w-[780px] font-serif text-[clamp(3.45rem,8.2vw,7.4rem)] font-medium leading-[0.91] tracking-[-0.065em] text-[#FAF8F2]"
      >
        {HERO_CONTENT.title.lineOne}
        <br />

        {HERO_CONTENT.title.lineTwo}
        <br />

        <span className="relative inline-block text-[#D0B17A]">
          {HERO_CONTENT.title.highlight}

          <svg
            aria-hidden="true"
            viewBox="0 0 420 20"
            preserveAspectRatio="none"
            className="absolute -bottom-3 left-0 h-3 w-[88%] sm:-bottom-4 sm:h-4"
          >
            <path
              d="M3 14C105 2 265 3 416 11"
              fill="none"
              stroke="#D0B17A"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h1>

      {/* Description */}
      <p className="mt-8 max-w-[550px] text-[14px] leading-7 text-white/75 sm:mt-10 sm:text-[16px] sm:leading-8">
        {HERO_CONTENT.description}
      </p>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
        <Link
          href={HERO_CONTENT.primaryCta.href}
          className="group inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#D0B17A] py-2 pl-6 pr-2 text-[12px] font-bold text-[#173D32] shadow-[0_12px_35px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E1C493] hover:shadow-[0_16px_40px_rgba(0,0,0,0.22)] sm:text-[13px]"
        >
          {HERO_CONTENT.primaryCta.label}

          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173D32] text-white transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-[18px] w-[18px]" />
          </span>
        </Link>

        <Link
          href={HERO_CONTENT.secondaryCta.href}
          className="group inline-flex min-h-[54px] items-center gap-3 rounded-full border border-white/35 bg-white/[0.07] px-5 text-[12px] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#D0B17A]/70 hover:bg-white/[0.13] sm:px-6 sm:text-[13px]"
        >
          {HERO_CONTENT.secondaryCta.label}

          <MoveRight className="h-4 w-4 text-[#D0B17A] transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Editorial proof points */}
      <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/20 pt-6 sm:mt-12 sm:gap-x-10 sm:pt-7">
        {HERO_STATS.map((stat, index) => (
          <div key={stat.label} className="flex items-center gap-7 sm:gap-10">
            <div>
              <p className="font-serif text-[17px] text-[#D0B17A] sm:text-xl">
                {stat.value}
              </p>

              <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.17em] text-white/55 sm:text-[9px]">
                {stat.label}
              </p>
            </div>

            {index < HERO_STATS.length - 1 && (
              <span
                aria-hidden="true"
                className="h-8 w-px bg-white/20"
              />
            )}
          </div>
        ))}
      </div>

      {/* Small brand signature */}
      <div className="mt-7 hidden items-center gap-2 text-white/45 sm:flex">
        <span className="h-1 w-1 rounded-full bg-[#D0B17A]" />

        <span className="text-[9px] font-medium uppercase tracking-[0.25em]">
          {HERO_CONTENT.storyLabel}
        </span>
      </div>
    </motion.div>
  );
}
