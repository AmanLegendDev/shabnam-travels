
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import { HERO_DESTINATIONS } from "./heroData";

export default function HeroDestinationRail() {
  return (
    <aside
      aria-label="Explore featured Himalayan destinations"
      className="absolute inset-x-0 bottom-[72px] z-20"
    >
      <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-5 px-5 sm:px-9 lg:px-16">
        {/* Section introduction */}
        <div className="hidden shrink-0 pb-2 xl:block">
          <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-[#D0B17A]">
            <MapPin className="h-3.5 w-3.5" />
            Find your escape
          </p>

          <p className="mt-2 max-w-[170px] font-serif text-[23px] leading-tight text-white">
            Places worth the journey.
          </p>
        </div>

        {/* Destination cards */}
        <div className="flex min-w-0 flex-1 gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4 xl:justify-end">
          {HERO_DESTINATIONS.map((destination, index) => (
            <Link
              key={destination.name}
              href={destination.href}
              className="group relative h-[78px] min-w-[190px] flex-1 overflow-hidden rounded-[16px] border border-white/20 bg-[#173D32]/70 shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D0B17A]/70 sm:h-[88px] sm:min-w-[215px] sm:max-w-[270px] sm:rounded-[19px]"
            >
              <Image
                src={destination.image}
                alt={`${destination.name} — ${destination.subtitle}`}
                fill
                sizes="(max-width: 640px) 190px, 270px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#102D24]/90 via-[#102D24]/50 to-[#102D24]/10" />

              <div className="relative flex h-full items-center justify-between gap-2 px-4 sm:px-5">
                <div className="min-w-0">
                  <span className="block text-[8px] font-semibold uppercase tracking-[0.2em] text-[#D0B17A]">
                    0{index + 1} / HIMALAYAS
                  </span>

                  <span className="mt-1 block truncate font-serif text-[19px] leading-tight text-white sm:text-[21px]">
                    {destination.name}
                  </span>

                  <span className="mt-0.5 block truncate text-[9px] text-white/65 sm:text-[10px]">
                    {destination.subtitle}
                  </span>
                </div>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-[#D0B17A] group-hover:bg-[#D0B17A] group-hover:text-[#173D32]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}

          {/* Explore all */}
          <Link
            href="/destinations"
            className="group flex h-[78px] min-w-[112px] shrink-0 items-center justify-center gap-2 rounded-[16px] border border-white/25 bg-white/[0.08] px-4 text-white backdrop-blur-md transition-all duration-300 hover:border-[#D0B17A]/70 hover:bg-white/[0.15] sm:h-[88px] sm:min-w-[130px] sm:rounded-[19px]"
          >
            <span className="text-left">
              <span className="block text-[8px] font-semibold uppercase tracking-[0.18em] text-white/55">
                Discover
              </span>

              <span className="mt-1 block text-[11px] font-bold sm:text-xs">
                All Places
              </span>
            </span>

            <ArrowUpRight className="h-4 w-4 text-[#D0B17A] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
