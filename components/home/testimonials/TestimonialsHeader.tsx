
"use client";

import { motion } from "framer-motion";

export default function TestimonialsHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mx-auto max-w-3xl text-center"
    >
      <div className="mb-6 flex items-center justify-center gap-3">
        <span className="h-px w-9 bg-[#B18A50]" />

        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#477B61]">
          Words From Our Travellers
        </span>

        <span className="h-px w-9 bg-[#B18A50]" />
      </div>

      <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-[#183D32] sm:text-5xl lg:text-6xl">
        Every journey leaves
        <span className="mt-1 block italic text-[#477B61]">
          a beautiful story.
        </span>
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#626C64] sm:text-base sm:leading-8">
        The most meaningful part of what we do is hearing from the people
        who travel with us. Discover the experiences and memories our
        travellers choose to share.
      </p>
    </motion.div>
  );
}
