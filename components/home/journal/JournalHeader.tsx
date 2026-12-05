
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function JournalHeader() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
      <div className="max-w-3xl">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-10 bg-[#B18A50]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#477B61] sm:text-[11px]">
            Stories From The Mountains
          </span>
        </div>

        <h2
          id="journal-heading"
          className="font-serif text-4xl font-medium leading-[1.04] tracking-[-0.04em] text-[#183D32] sm:text-5xl lg:text-6xl"
        >
          The Shabnam
          <br />
          <span className="text-[#477B61]">Journal.</span>
        </h2>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-[#183D32]/65 sm:text-base sm:leading-8">
          Travel inspiration, destination guides and stories from
          the Himalayas. Discover new places, find helpful travel
          insights and get inspired for the journey ahead.
        </p>
      </div>

      <Link
        href="/blogs"
        className="group inline-flex w-fit items-center gap-3 border-b border-[#183D32]/20 pb-2 text-sm font-semibold text-[#183D32] transition-colors duration-300 hover:border-[#B18A50] hover:text-[#477B61] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B18A50]"
      >
        <span>Read all stories</span>

        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#183D32]/15 transition-all duration-300 group-hover:border-[#183D32] group-hover:bg-[#183D32] group-hover:text-white">
          <ArrowUpRight
            aria-hidden="true"
            size={15}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:rotate-45"
          />
        </span>
      </Link>
    </div>
  );
}
