
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Mountain } from "lucide-react";

import { STORY } from "./storyData";

export default function StoryImage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mx-auto w-full max-w-[600px] lg:ml-auto"
    >
      {/* Decorative background shapes */}
      <div
        aria-hidden="true"
        className="absolute -right-5 -top-5 h-36 w-36 rounded-full border border-[#D0B17A]/40 sm:-right-8 sm:-top-8 sm:h-48 sm:w-48"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-[#D0B17A]/15 blur-3xl sm:-bottom-8 sm:-left-8 sm:h-44 sm:w-44"
      />

      {/* Main photograph */}
      <div className="relative aspect-[4/4.7] overflow-hidden rounded-[26px] bg-[#173D32] shadow-[0_30px_75px_rgba(23,61,50,0.17)] sm:rounded-[34px]">
        <Image
          src={STORY.image}
          alt="A scenic Himalayan landscape representing the Shabnam Travels experience"
          fill
          sizes="(max-width: 1023px) 90vw, 48vw"
          className="object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
        />

        {/* Subtle image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#102D24]/65 via-transparent to-[#102D24]/5" />

        {/* Image label */}
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#102D24]/35 px-4 py-2 backdrop-blur-md sm:left-7 sm:top-7">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D0B17A]" />

          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white">
            Explore the Himalayas
          </span>
        </div>

        {/* Bottom photograph caption */}
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 sm:inset-x-7 sm:bottom-7">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.23em] text-[#E4C997]">
              A world waiting to be explored
            </p>

            <h3 className="mt-2 max-w-[280px] font-serif text-[27px] leading-tight text-white sm:text-[34px]">
              Find beauty in every journey.
            </h3>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-md">
            <Mountain className="h-5 w-5" />
          </span>
        </div>
      </div>

      {/* Floating philosophy card */}
      <div className="absolute -bottom-9 left-4 right-4 z-10 rounded-[20px] border border-[#173D32]/10 bg-[#FAF8F2] p-4 shadow-[0_18px_45px_rgba(23,61,50,0.12)] sm:-bottom-10 sm:left-auto sm:right-[-22px] sm:w-[270px] sm:p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#173D32] text-[#D0B17A]">
            <ArrowUpRight className="h-5 w-5" />
          </span>

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#A18452]">
              Our Philosophy
            </p>

            <h3 className="mt-1 font-serif text-[21px] leading-tight text-[#173D32]">
              Travel at your own pace.
            </h3>

            <p className="mt-1.5 text-[11px] leading-5 text-[#344C42]/65">
              Make room for the moments that make a journey special.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
