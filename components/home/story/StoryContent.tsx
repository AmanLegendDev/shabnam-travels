
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Compass,
} from "lucide-react";

import { STORY } from "./storyData";

export default function StoryContent() {
  return (
    <div className="max-w-[650px]">
      {/* Editorial eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mb-7 flex items-center gap-3"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#173D32]/15 bg-[#173D32]/5">
          <Compass className="h-4 w-4 text-[#173D32]" />
        </span>

        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8A7148] sm:text-[11px]">
          {STORY.eyebrow}
        </span>

        <span className="h-px w-10 bg-[#D0B17A]" />
      </motion.div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, delay: 0.05 }}
        className="max-w-[620px] font-serif text-[clamp(2.8rem,5vw,5rem)] font-medium leading-[1.02] tracking-[-0.055em] text-[#173D32]"
      >
        {STORY.title.line1}
        <br />

        <span className="text-[#173D32]/75">
          {STORY.title.line2}
        </span>

        <br />

        <span className="relative inline-block text-[#A18452]">
          {STORY.title.highlight}

          <span
            aria-hidden="true"
            className="absolute -bottom-2 left-0 h-px w-[75%] bg-[#D0B17A]"
          />
        </span>
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.12 }}
        className="mt-8 max-w-[560px] text-[15px] leading-[1.9] text-[#344C42]/75 sm:text-base"
      >
        {STORY.description}
      </motion.p>

      {/* Brand principles */}
      <div className="mt-9 space-y-6 sm:mt-10">
        {STORY.points.map((point, index) => (
          <motion.div
            key={point.title}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            className="group flex gap-4"
          >
            {/* Numbered icon */}
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#173D32]/15 bg-white text-[#173D32] transition-all duration-300 group-hover:border-[#173D32] group-hover:bg-[#173D32] group-hover:text-[#FAF8F2]">
              <Check className="h-4 w-4" strokeWidth={2} />
            </span>

            {/* Point content */}
            <div className="min-w-0 flex-1 border-b border-[#173D32]/10 pb-5">
              <h3 className="text-[14px] font-bold tracking-[-0.01em] text-[#173D32] sm:text-[15px]">
                {point.title}
              </h3>

              <p className="mt-1.5 max-w-[470px] text-[13px] leading-6 text-[#344C42]/65 sm:text-sm sm:leading-7">
                {point.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Closing signature */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A7148]"
      >
        <span className="h-px w-8 bg-[#D0B17A]" />

        Discover. Experience. Remember.

        <ArrowUpRight className="h-3.5 w-3.5" />
      </motion.div>
    </div>
  );
}
