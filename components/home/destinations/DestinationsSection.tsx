
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import DestinationsHeader from "./DestinationsHeader";
import DestinationGrid from "./DestinationGrid";

export interface HomeDestination {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description?: string;
  country: string;
  state: string;
  city: string;
  bestTime: string;
  altitude: string;
  heroImage: string;
  gallery: string[];
  startingPrice: number;
  duration: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  featuredOrder: number;
  seoTitle?: string;
  seoDescription?: string;
  status: "active" | "draft";
}

interface DestinationsSectionProps {
  destinations: HomeDestination[];
}

export default function DestinationsSection({
  destinations,
}: DestinationsSectionProps) {
  const visibleDestinations = destinations
    .filter((destination) => destination.status === "active")
    .sort((a, b) => a.featuredOrder - b.featuredOrder)
    .slice(0, 4);

  if (visibleDestinations.length === 0) {
    return null;
  }

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="relative isolate overflow-hidden bg-[#FAF8F2] py-24 sm:py-28 lg:py-36"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 -z-10 h-[380px] w-[380px] rounded-full bg-[#173D32]/[0.045] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#D0B17A]/[0.12] blur-3xl"
      />

      {/* Editorial edge details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-32 h-px w-20 bg-[#D0B17A] sm:w-36"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-px w-16 bg-[#173D32]/15 sm:w-28"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <DestinationsHeader />

        {/* Destination cards */}
        <DestinationGrid destinations={visibleDestinations} />

        {/* Bottom editorial footer */}
        <div className="mt-12 flex flex-col gap-5 border-t border-[#173D32]/10 pt-7 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-lg italic text-[#173D32]/65">
            Your next unforgettable journey begins here.
          </p>

          <Link
            href="/destinations"
            className="group inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-[0.19em] text-[#173D32] transition-colors hover:text-[#A18452]"
          >
            View every destination

            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
