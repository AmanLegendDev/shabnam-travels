
"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Hotel,
  HelpCircle,
  Info,
  Home,
  BookOpen,
  Mail,
  Package,
  Star,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { NAV_ITEMS } from "./navigation";

type Props = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

const ICONS: Record<string, LucideIcon> = {
  Home,
  Destinations: Compass,
  Packages: Package,
  Hotels: Hotel,
  Reviews: Star,
  Blogs: BookOpen,
  FAQs: HelpCircle,
  About: Info,
  Contact: Mail,
};

const DEFAULT_ICON = Compass;

export default function MobileMenu({
  open,
  pathname,
  onClose,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-[#102D24]/55 backdrop-blur-[5px] lg:hidden"
          />

          {/* Drawer */}
          <motion.aside
            id="shabnam-mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Shabnam Travels navigation"
            initial={{ opacity: 0, y: -16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.985 }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-x-3 bottom-3 top-3 z-[90] flex flex-col overflow-hidden rounded-[27px] border border-[#173D32]/10 bg-[#FAF8F2] shadow-[0_30px_100px_rgba(10,35,27,0.28)] lg:hidden"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#173D32]/[0.09] px-5 py-4">
              <Link
                href="/"
                onClick={onClose}
                aria-label="Shabnam Travels home"
                className="group flex items-center gap-3"
              >
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C5A875]/35 bg-[#173D32]/[0.045]">
                  <Image
                    src="/logo.png"
                    alt="Shabnam Travels"
                    width={44}
                    height={44}
                    sizes="44px"
                    className="h-full w-full object-contain p-1"
                  />
                </span>

                <span className="flex flex-col leading-none">
                  <span className="font-serif text-[19px] font-semibold tracking-[-0.035em] text-[#173D32]">
                    Shabnam
                  </span>
                  <span className="mt-[5px] text-[9px] font-semibold uppercase tracking-[0.28em] text-[#A68B5B]">
                    Travels
                  </span>
                </span>
              </Link>

              <button
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#173D32]/10 bg-white text-[#173D32] transition-all hover:bg-[#173D32] hover:text-white active:scale-95"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            {/* Navigation */}
            <nav
              aria-label="Mobile navigation"
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-5"
            >
              <div className="mb-4 px-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.27em] text-[#A68B5B]">
                  Explore Shabnam Travels
                </p>
                <p className="mt-1 font-serif text-[21px] text-[#173D32]">
                  Your journey begins here.
                </p>
              </div>

              <ul className="space-y-1">
                {NAV_ITEMS.map((item, index) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                  const Icon =
                    ICONS[item.label] ?? DEFAULT_ICON;

                  return (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.025,
                        duration: 0.2,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={[
                          "group flex items-center gap-3.5 rounded-2xl px-3.5 py-3 transition-all duration-200",
                          active
                            ? "bg-[#173D32] text-white shadow-[0_7px_18px_rgba(23,61,50,0.13)]"
                            : "text-[#173D32] hover:bg-[#173D32]/[0.045]",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                            active
                              ? "bg-white/10 text-[#D4B47B]"
                              : "bg-[#C5A875]/[0.13] text-[#A68B5B] group-hover:bg-[#173D32] group-hover:text-[#D4B47B]",
                          ].join(" ")}
                        >
                          <Icon className="h-[17px] w-[17px]" />
                        </span>

                        <span className="min-w-0 flex-1 text-[14px] font-semibold">
                          {item.label}
                        </span>

                        <span
                          className={[
                            "text-[10px] font-medium tabular-nums",
                            active
                              ? "text-white/45"
                              : "text-[#173D32]/25",
                          ].join(" ")}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <ArrowUpRight
                          className={[
                            "h-4 w-4 shrink-0 transition-all duration-200",
                            active
                              ? "text-[#D4B47B]"
                              : "text-[#173D32]/25 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A68B5B]",
                          ].join(" ")}
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom CTA */}
            <div className="shrink-0 border-t border-[#173D32]/[0.09] p-4">
              <Link
                href="/under-development"
                onClick={onClose}
                className="group flex items-center justify-between gap-3 rounded-2xl bg-[#C5A875] px-4 py-3.5 text-[#173D32] shadow-[0_10px_28px_rgba(166,139,91,0.17)] transition-all duration-200 hover:bg-[#D3B988] active:scale-[0.99]"
              >
                <span className="min-w-0">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.23em] text-[#173D32]/60">
                    Let’s plan something special
                  </span>

                  <span className="mt-1 block text-[14px] font-bold">
                    Plan Your Journey
                  </span>
                </span>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173D32] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowUpRight className="h-[18px] w-[18px]" />
                </span>
              </Link>

              <p className="mt-3 text-center text-[9px] font-medium tracking-[0.12em] text-[#173D32]/35">
                DISCOVER · EXPLORE · EXPERIENCE
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
