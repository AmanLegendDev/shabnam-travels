
"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Mountain,
  Sparkles,
  MapPin,
} from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

const DESTINATIONS = [
  {
    number: "01",
    name: "Explore Destinations",
    description: "Find your next unforgettable destination.",
    href: "/destinations",
    icon: Compass,
  },
  {
    number: "02",
    name: "Himalayan Escapes",
    description: "Discover mountains, valleys and peaceful stays.",
    href: "/destinations",
    icon: Mountain,
  },
  {
    number: "03",
    name: "Curated Packages",
    description: "Thoughtfully planned journeys for every traveller.",
    href: "/packages",
    icon: Sparkles,
  },
];

export default function DestinationMegaMenu({
  open,
  onClose,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.985 }}
          transition={{
            duration: 0.24,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute left-1/2 top-[calc(100%+13px)] z-[80] w-[min(790px,calc(100vw-32px))] -translate-x-1/2"
        >
          <div className="overflow-hidden rounded-[26px] border border-[#173D32]/10 bg-[#FAF8F2] shadow-[0_28px_85px_rgba(20,48,39,0.19)]">
            <div className="grid md:grid-cols-[0.92fr_1.35fr]">
              {/* Editorial panel */}
              <div className="relative min-h-[290px] overflow-hidden bg-[#173D32] p-7 text-white sm:p-9">
                <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full border border-[#C5A875]/20" />
                <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-[#C5A875]/20" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07]">
                    <Compass className="h-5 w-5 text-[#D4B47B]" />
                  </div>

                  <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#D4B47B]">
                    The art of travelling
                  </p>

                  <h3 className="mt-3 max-w-[260px] font-serif text-[31px] leading-[1.13] tracking-[-0.035em] sm:text-[35px]">
                    Every journey has a story.
                  </h3>

                  <p className="mt-4 max-w-[270px] text-[13px] leading-6 text-white/65">
                    Discover inspiring destinations and thoughtfully
                    planned travel experiences with Shabnam Travels.
                  </p>

                  <Link
                    href="/under-development"
                    onClick={onClose}
                    className="group mt-auto inline-flex w-fit items-center gap-2 pt-7 text-[13px] font-semibold text-white"
                  >
                    Discover destinations
                    <ArrowUpRight className="h-4 w-4 text-[#D4B47B] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Destination links */}
              <div className="p-5 sm:p-7">
                <div className="mb-5 flex items-center justify-between px-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68B5B]">
                      Find your escape
                    </p>
                    <h4 className="mt-1 font-serif text-[22px] text-[#173D32]">
                      Where to next?
                    </h4>
                  </div>

                  <MapPin className="h-5 w-5 text-[#A68B5B]" />
                </div>

                <div className="space-y-1">
                  {DESTINATIONS.map((destination, index) => {
                    const Icon = destination.icon;

                    return (
                      <motion.div
                        key={destination.number}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: index * 0.055,
                          duration: 0.22,
                        }}
                      >
                        <Link
                          href={destination.href}
                          onClick={onClose}
                          className="group flex items-center gap-4 rounded-2xl p-3.5 transition-all duration-200 hover:bg-[#173D32]/[0.045] sm:p-4"
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#173D32]/[0.07] bg-white text-[#A68B5B] transition-all duration-200 group-hover:border-[#C5A875]/30 group-hover:bg-[#173D32] group-hover:text-[#D4B47B]">
                            <Icon className="h-[18px] w-[18px]" />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block text-[13px] font-semibold text-[#173D32]">
                              {destination.name}
                            </span>

                            <span className="mt-1 block text-[11px] leading-5 text-[#173D32]/50">
                              {destination.description}
                            </span>
                          </span>

                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#173D32]/30 transition-all duration-200 group-hover:translate-x-1 group-hover:bg-[#C5A875]/15 group-hover:text-[#173D32]">
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-5 border-t border-[#173D32]/[0.08] pt-5">
                  <Link
                    href="/under-development"
                    onClick={onClose}
                    className="group flex items-center justify-between rounded-xl px-3 py-2 text-[12px] font-semibold text-[#173D32]/70 transition-colors hover:text-[#A68B5B]"
                  >
                    Browse all travel packages
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
