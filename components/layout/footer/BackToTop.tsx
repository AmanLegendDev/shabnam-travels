
"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }}
      aria-label="Back to top"
      className="group ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] transition-all duration-300 hover:border-[#D0B17A]/60 hover:bg-[#D0B17A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D0B17A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#183D32] motion-reduce:transition-none"
    >
      <ArrowUp
        aria-hidden="true"
        size={16}
        strokeWidth={1.7}
        className="text-white/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-[#183D32] motion-reduce:transition-none"
      />
    </button>
  );
}
