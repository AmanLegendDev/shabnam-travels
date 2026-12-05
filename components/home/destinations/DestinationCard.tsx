
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Star,
  Clock3,
} from "lucide-react";

import type { HomeDestination } from "./DestinationsSection";

interface DestinationCardProps {
  destination: HomeDestination;
  featured?: boolean;
  priority?: boolean;
}

export default function DestinationCard({
  destination,
  featured = false,
  priority = false,
}: DestinationCardProps) {
  const image =
    destination.heroImage ||
    destination.gallery?.[0] ||
    "";

  const hasRating =
    destination.rating > 0 &&
    destination.reviewCount > 0;

  const hasPrice = destination.startingPrice > 0;

  const location = [
    destination.city,
    destination.state,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <Link
      href={`/destinations/${destination.slug}`}
      aria-label={`Explore ${destination.name}`}
      className="group block h-full rounded-[26px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A18452]/40"
    >
      <article
        className={[
          "relative isolate h-full min-h-[390px] overflow-hidden rounded-[26px] bg-[#173D32] shadow-[0_20px_55px_rgba(23,61,50,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_65px_rgba(23,61,50,0.20)] sm:rounded-[30px]",
          featured
            ? "sm:min-h-[520px] lg:min-h-[570px]"
            : "sm:min-h-[430px] lg:min-h-[470px]",
        ].join(" ")}
      >
        {/* Destination image */}
        {image ? (
          <Image
            src={image}
            alt={`${destination.name}, ${destination.state || destination.country}`}
            fill
            priority={priority}
            sizes={
              featured
                ? "(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 58vw"
                : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
            }
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07] motion-reduce:transform-none"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(208,177,122,0.28),transparent_38%),linear-gradient(145deg,#244F40,#102D24)]"
          />
        )}

        {/* Cinematic overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102D24] via-[#102D24]/30 to-[#102D24]/5 opacity-95 transition-opacity duration-500 group-hover:opacity-100"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#102D24]/15 to-transparent"
        />

        {/* Top information */}
        <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3 sm:inset-x-7 sm:top-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#102D24]/35 px-3.5 py-2 backdrop-blur-md">
            <MapPin className="h-3 w-3 text-[#D0B17A]" />

            <span className="max-w-[190px] truncate text-[9px] font-semibold uppercase tracking-[0.15em] text-white/90">
              {location || destination.country || "Discover"}
            </span>
          </span>

          <span className="font-serif text-sm tracking-wider text-white/70">
            {featured ? "01" : "02"}
          </span>
        </div>

        {/* Bottom content */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-8">
          {/* Gold accent */}
          <div
            aria-hidden="true"
            className="mb-5 h-px w-10 bg-[#D0B17A] transition-all duration-500 group-hover:w-20"
          />

          {/* Destination name */}
          <h3
            className={[
              "max-w-[600px] font-serif font-medium leading-[0.95] tracking-[-0.035em] text-white",
              featured
                ? "text-[42px] sm:text-6xl lg:text-[68px]"
                : "text-[36px] sm:text-5xl",
            ].join(" ")}
          >
            {destination.name}
          </h3>

          {/* Description */}
          {destination.shortDescription && (
            <p
              className={[
                "mt-4 max-w-xl leading-6 text-white/75",
                featured
                  ? "text-sm sm:text-base sm:leading-7"
                  : "line-clamp-2 text-sm",
              ].join(" ")}
            >
              {destination.shortDescription}
            </p>
          )}

          {/* Destination metadata */}
          <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/20 pt-5">
            <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3">
              {destination.duration && (
                <div className="flex items-center gap-2">
                  <Clock3 className="h-3.5 w-3.5 text-[#D0B17A]" />

                  <div>
                    <p className="text-[8px] uppercase tracking-[0.15em] text-white/50">
                      Duration
                    </p>

                    <p className="mt-0.5 text-xs font-medium text-white">
                      {destination.duration}
                    </p>
                  </div>
                </div>
              )}

              {hasPrice && (
                <div>
                  <p className="text-[8px] uppercase tracking-[0.15em] text-white/50">
                    Starting from
                  </p>

                  <p className="mt-0.5 text-xs font-semibold text-white">
                    ₹{destination.startingPrice.toLocaleString("en-IN")}
                  </p>
                </div>
              )}

              {hasRating && (
                <div className="flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-[#D0B17A] text-[#D0B17A]" />

                  <span className="text-xs font-semibold text-white">
                    {destination.rating.toFixed(1)}
                  </span>

                  <span className="text-[10px] text-white/55">
                    ({destination.reviewCount})
                  </span>
                </div>
              )}
            </div>

            {/* Explore arrow */}
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FAF8F2] text-[#173D32] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#D0B17A]"
            >
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
        </div>

        {/* Subtle border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[26px] border border-white/0 transition-colors duration-500 group-hover:border-white/25 sm:rounded-[30px]"
        />
      </article>
    </Link>
  );
}
