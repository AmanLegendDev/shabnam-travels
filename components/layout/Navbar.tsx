
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

import NavbarLogo from "./NavbarLogo";
import DesktopNavigation from "./DesktopNavigation";
import DestinationMegaMenu from "./DestinationMegaMenu";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [destinationsOpen, setDestinationsOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setDestinationsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDestinationsOpen(false);
  }, [pathname]);

  const closeMenus = useCallback(() => {
    setMobileOpen(false);
    setDestinationsOpen(false);
  }, []);

  const toggleDestinations = useCallback(() => {
    setDestinationsOpen((previous) => !previous);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={[
            "relative mx-auto flex h-[72px] max-w-[1480px] items-center justify-between rounded-[20px] border px-4 transition-all duration-300 sm:h-[78px] sm:px-6 lg:px-8",
            scrolled
              ? "border-[#173D32]/10 bg-[#FAF8F2]/95 shadow-[0_14px_45px_rgba(23,61,50,0.10)] backdrop-blur-2xl"
              : "border-white/50 bg-[#FAF8F2]/85 shadow-[0_8px_35px_rgba(23,61,50,0.06)] backdrop-blur-xl",
          ].join(" ")}
        >
          <NavbarLogo />

          <div className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
            <DesktopNavigation
              pathname={pathname}
              destinationsOpen={destinationsOpen}
              onDestinationToggle={toggleDestinations}
              onCloseMenu={closeMenus}
            />
          </div>

          <div className="ml-auto flex items-center gap-3">
            <Link
              href="/under-development"
              onClick={closeMenus}
              className="group hidden items-center gap-3 rounded-full bg-[#173D32] py-3 pl-5 pr-4 text-[13px] font-semibold text-white shadow-[0_8px_22px_rgba(23,61,50,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#214D40] hover:shadow-[0_12px_28px_rgba(23,61,50,0.22)] lg:inline-flex"
            >
              Plan Your Journey

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-[#C5A875] group-hover:text-[#173D32]">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="shabnam-mobile-navigation"
              onClick={() => {
                setMobileOpen((previous) => !previous);
                setDestinationsOpen(false);
              }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#173D32]/10 bg-white/80 text-[#173D32] transition-all duration-200 hover:bg-[#173D32] hover:text-white active:scale-95 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -35, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 35, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                >
                  {mobileOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          <DestinationMegaMenu
            open={destinationsOpen}
            onClose={() => setDestinationsOpen(false)}
          />
        </motion.div>
      </header>

      <MobileMenu
        open={mobileOpen}
        pathname={pathname}
        onClose={closeMenus}
      />
    </>
  );
}
