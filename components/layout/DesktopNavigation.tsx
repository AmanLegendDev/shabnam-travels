
"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

import { NAV_ITEMS } from "./navigation";

type Props = {
  pathname: string;
  destinationsOpen: boolean;
  onDestinationToggle: () => void;
  onCloseMenu: () => void;
};

export default function DesktopNavigation({
  pathname,
  destinationsOpen,
  onDestinationToggle,
  onCloseMenu,
}: Props) {
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex">
      <ul className="flex items-center gap-0.5 xl:gap-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);

          if (item.hasMegaMenu) {
            return (
              <li key={item.label}>
                <button
                  type="button"
                  aria-expanded={destinationsOpen}
                  aria-haspopup="true"
                  onClick={onDestinationToggle}
                  className={[
                    "relative flex items-center gap-2 rounded-full px-3 py-3 text-[12px] font-semibold transition-colors xl:px-3.5 xl:text-[13px]",
                    active || destinationsOpen
                      ? "text-[#173D32]"
                      : "text-[#173D32]/65 hover:text-[#173D32]",
                  ].join(" ")}
                >
                  {(active || destinationsOpen) && (
                    <motion.span
                      layoutId="shabnam-active-navigation"
                      className="absolute inset-0 -z-10 rounded-full bg-[#173D32]/[0.07]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  {item.label}

                  <ChevronDown
                    className={[
                      "h-3.5 w-3.5 transition-transform duration-200",
                      destinationsOpen
                        ? "rotate-180 text-[#A68B5B]"
                        : "text-[#173D32]/45",
                    ].join(" ")}
                  />
                </button>
              </li>
            );
          }

          return (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={onCloseMenu}
                aria-current={active ? "page" : undefined}
                className={[
                  "relative block rounded-full px-3 py-3 text-[12px] font-semibold transition-colors xl:px-3.5 xl:text-[13px]",
                  active
                    ? "text-[#173D32]"
                    : "text-[#173D32]/65 hover:text-[#173D32]",
                ].join(" ")}
              >
                {active && (
                  <motion.span
                    layoutId="shabnam-active-navigation"
                    className="absolute inset-0 -z-10 rounded-full bg-[#173D32]/[0.07]"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
