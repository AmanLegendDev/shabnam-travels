
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Heart,
} from "lucide-react";

import { HERO_TRUST_ITEMS } from "./heroData";

const TRUST_ICONS = [
  Compass,
  CheckCircle2,
  Heart,
];

export default function HeroTrustBar() {
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-[#102D24]/80 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[60px] max-w-[1600px] flex-wrap items-center justify-between gap-x-5 gap-y-3 px-5 py-3 sm:px-9 lg:px-16">
        {/* Trust points */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8">
          {HERO_TRUST_ITEMS.map((item, index) => {
            const Icon = TRUST_ICONS[index] ?? Compass;

            return (
              <Link
                key={item.label}
                href={item.href}
                className="group inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.13em] text-white/65 transition-colors duration-200 hover:text-[#D0B17A] sm:text-[10px] sm:tracking-[0.16em]"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-[#D0B17A]" />

                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Brand signature */}
        <Link
          href="/about"
          className="group hidden items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.19em] text-white/50 transition-colors hover:text-white sm:inline-flex"
        >
          Crafted for meaningful journeys

          <ArrowUpRight className="h-3.5 w-3.5 text-[#D0B17A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
