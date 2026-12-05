
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Clock3 } from "lucide-react";

import type { HomePackage } from "./FeaturedPackagesGrid";

interface FeaturedPackageCardProps {
  packageData: HomePackage;
  featured?: boolean;
  priority?: boolean;
  position: number;
}

export default function FeaturedPackageCard({
  packageData,
  featured = false,
  priority = false,
  position,
}: FeaturedPackageCardProps) {
  const image =
    packageData.heroImage ||
    packageData.gallery?.[0] ||
    "";

  const destinationName = packageData.destination?.name || "";

  const hasDiscount =
    packageData.discountedPrice > 0 &&
    packageData.originalPrice > 0 &&
    packageData.discountedPrice < packageData.originalPrice;

  const hasPrice =
    packageData.discountedPrice > 0 ||
    packageData.originalPrice > 0;

  const displayPrice =
    packageData.discountedPrice > 0
      ? packageData.discountedPrice
      : packageData.originalPrice;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((packageData.originalPrice - packageData.discountedPrice) /
          packageData.originalPrice) *
          100
      )
    : 0;

  const highlights =
    packageData.highlights?.filter(Boolean).slice(0, 3) || [];

  return (
    <Link
      href={`/packages/${packageData.slug}`}
      aria-label={`Explore ${packageData.name}`}
      className="group block h-full"
    >
      <article
        className={[
          "relative isolate h-full overflow-hidden bg-[#183D32]",
          "shadow-[0_18px_55px_rgba(24,61,50,0.10)]",
          featured
            ? "min-h-[540px] sm:min-h-[590px] lg:min-h-[640px]"
            : "min-h-[320px] sm:min-h-[350px] lg:min-h-[296px]",
        ].join(" ")}
      >
        {/* Package image */}
        {image ? (
          <Image
            src={image}
            alt={`${packageData.name}${
              destinationName ? `, ${destinationName}` : ""
            }`}
            fill
            priority={priority}
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 58vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
            }
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="absolute inset-0 bg-[#244C3D]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(177,138,80,0.18),transparent_45%)]" />
          </div>
        )}

        {/* Cinematic overlay */}
        <div
          aria-hidden="true"
          className={[
            "absolute inset-0",
            featured
              ? "bg-gradient-to-t from-[#102D24] via-[#183D32]/40 to-transparent"
              : "bg-gradient-to-t from-[#102D24] via-[#183D32]/55 to-transparent",
          ].join(" ")}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/5 transition-colors duration-500 group-hover:bg-black/15"
        />

        {/* Gold accent */}
        <div
          aria-hidden="true"
          className="absolute left-6 top-6 h-px w-10 bg-[#D0B17A] transition-all duration-500 group-hover:w-16"
        />

        {/* Position */}
        <span className="absolute right-6 top-5 font-serif text-sm font-light text-white/65">
          {String(position).padStart(2, "0")}
        </span>

        {/* Featured badge */}
        {featured && (
          <div className="absolute left-6 top-10">
            <span className="inline-flex items-center gap-2 border border-white/20 bg-[#183D32]/50 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D0B17A]" />
              Featured Journey
            </span>
          </div>
        )}

        {/* Content */}
        <div
          className={[
            "absolute inset-x-0 bottom-0",
            featured ? "p-6 sm:p-8 lg:p-10" : "p-5 sm:p-6",
          ].join(" ")}
        >
          {/* Destination */}
          {destinationName && (
            <div className="mb-3 flex items-center gap-2 text-white/75">
              <MapPin
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[#D0B17A]"
              />

              <span className="text-[9px] font-semibold uppercase tracking-[0.2em]">
                {destinationName}
              </span>
            </div>
          )}

          {/* Package title */}
          <h3
            className={[
              "max-w-2xl font-serif font-medium leading-[1.02] tracking-[-0.035em] text-white",
              featured
                ? "text-4xl sm:text-5xl lg:text-6xl"
                : "text-2xl sm:text-3xl",
            ].join(" ")}
          >
            {packageData.name}
          </h3>

          {/* Description */}
          {packageData.shortDescription && (
            <p
              className={[
                "mt-4 leading-7 text-white/75",
                featured
                  ? "max-w-xl text-sm sm:text-base"
                  : "line-clamp-2 max-w-lg text-xs sm:text-sm",
              ].join(" ")}
            >
              {packageData.shortDescription}
            </p>
          )}

          {/* Details and price */}
          <div
            className={[
              "flex gap-4 border-t border-white/20 pt-5",
              featured
                ? "mt-6 items-end justify-between"
                : "mt-5 items-center justify-between",
            ].join(" ")}
          >
            <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3">
              {/* Duration */}
              {packageData.duration && (
                <div>
                  <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-white/50">
                    Duration
                  </p>

                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
                    <Clock3 size={12} className="text-[#D0B17A]" />
                    {packageData.duration}
                  </p>
                </div>
              )}

              {/* Travel style */}
              {packageData.difficulty && (
                <div>
                  <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-white/50">
                    Travel style
                  </p>

                  <p className="mt-1 text-xs font-medium capitalize text-white/90">
                    {packageData.difficulty}
                  </p>
                </div>
              )}

              {/* Price */}
              {hasPrice && (
                <div>
                  <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-white/50">
                    Starting from
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-white">
                      ₹{displayPrice.toLocaleString("en-IN")}
                    </span>

                    {hasDiscount && (
                      <span className="text-[10px] text-white/50 line-through">
                        ₹{packageData.originalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Explore arrow */}
            <span
              aria-hidden="true"
              className={[
                "flex shrink-0 items-center justify-center rounded-full",
                "bg-[#FAF9F5] text-[#183D32]",
                "transition-all duration-500",
                "group-hover:rotate-45 group-hover:bg-[#D0B17A]",
                featured ? "h-12 w-12" : "h-10 w-10",
              ].join(" ")}
            >
              <ArrowUpRight
                className={featured ? "h-5 w-5" : "h-4 w-4"}
              />
            </span>
          </div>

          {/* Highlights */}
          {featured && highlights.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="rounded-full border border-white/20 bg-white/[0.07] px-3 py-1.5 text-[9px] font-medium text-white/80 backdrop-blur-sm"
                >
                  {highlight}
                </span>
              ))}
            </div>
          )}

          {/* Discount badge */}
          {featured && discountPercentage > 0 && (
            <span className="absolute right-6 top-[-42px] rounded-full bg-[#D0B17A] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#183D32] sm:right-8">
              {discountPercentage}% off
            </span>
          )}
        </div>

        {/* Hover border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border border-white/0 transition-colors duration-500 group-hover:border-white/25"
        />
      </article>
    </Link>
  );
}
