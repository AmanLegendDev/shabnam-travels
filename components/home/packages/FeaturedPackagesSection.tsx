
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import FeaturedPackagesHeader from "./FeaturedPackagesHeader";
import FeaturedPackagesGrid from "./FeaturedPackagesGrid";
import { FEATURED_PACKAGES_SECTION } from "./packagesData";

import type { HomePackage } from "./FeaturedPackagesGrid";

interface FeaturedPackagesSectionProps {
  packages: HomePackage[];
}

export default function FeaturedPackagesSection({
  packages,
}: FeaturedPackagesSectionProps) {
  const activeFeaturedPackages = packages.filter(
    (pkg) => pkg.status === "active" && pkg.featured === true
  );

  if (activeFeaturedPackages.length === 0) {
    return null;
  }

  return (
    <section
      id="packages"
      className="relative overflow-hidden bg-[#FAF9F5] py-20 sm:py-24 lg:py-32"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full border border-[#183D32]/[0.05]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-36 h-[280px] w-[280px] rounded-full border border-[#183D32]/[0.05]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <FeaturedPackagesHeader />

        {/* Package cards */}
        <FeaturedPackagesGrid packages={activeFeaturedPackages} />

        {/* Bottom editorial CTA */}
        <div className="relative mt-12 overflow-hidden bg-[#183D32] px-6 py-10 sm:mt-16 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-white/[0.08]"
          />

          <div
            aria-hidden="true"
            className="absolute -right-2 -top-10 h-52 w-52 rounded-full border border-white/[0.08]"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#D0B17A]" />

                <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D0B17A]">
                  {FEATURED_PACKAGES_SECTION.bottomEyebrow}
                </span>
              </div>

              <h3 className="font-serif text-3xl font-medium leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                {FEATURED_PACKAGES_SECTION.bottomTitle}
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">
                {FEATURED_PACKAGES_SECTION.bottomDescription}
              </p>
            </div>

            <Link
              href={FEATURED_PACKAGES_SECTION.href}
              className="group inline-flex w-fit shrink-0 items-center gap-5 bg-[#FAF9F5] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#183D32] transition-colors duration-300 hover:bg-[#D0B17A]"
            >
              {FEATURED_PACKAGES_SECTION.bottomLinkLabel}

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
