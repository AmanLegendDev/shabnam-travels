
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { FEATURED_PACKAGES_SECTION } from "./packagesData";

export default function FeaturedPackagesHeader() {
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end">
      <div className="max-w-2xl">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-10 bg-[#B18A50]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#477B61]">
            {FEATURED_PACKAGES_SECTION.eyebrow}
          </span>
        </div>

        <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-[#183D32] sm:text-5xl lg:text-6xl">
          {FEATURED_PACKAGES_SECTION.title}
          <span className="mt-1 block italic text-[#477B61]">
            {FEATURED_PACKAGES_SECTION.highlight}
          </span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-7 text-[#626C64] sm:text-base">
          {FEATURED_PACKAGES_SECTION.description}
        </p>
      </div>

      <Link
        href={FEATURED_PACKAGES_SECTION.href}
        className="group inline-flex w-fit shrink-0 items-center gap-4 border-b border-[#B18A50] pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#183D32] transition-colors hover:text-[#477B61]"
      >
        {FEATURED_PACKAGES_SECTION.linkLabel}

        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#183D32] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#B18A50]">
          <ArrowUpRight size={15} />
        </span>
      </Link>
    </div>
  );
}
