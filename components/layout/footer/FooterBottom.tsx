
import Link from "next/link";
import BackToTop from "./BackToTop";

export default function FooterBottom() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="border-t border-white/10">
      <div className="flex flex-col gap-6 py-7 sm:flex-row sm:items-center sm:justify-between">
        {/* Copyright */}
        <p className="text-xs leading-6 text-white/40">
          © {currentYear}{" "}
          <span className="font-medium text-white/70">
            Shabnam Travels.
          </span>{" "}
          All rights reserved.
        </p>

        {/* Legal links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            href="/privacy-policy"
            className="text-xs text-white/40 transition-colors hover:text-[#D0B17A]"
          >
            Privacy Policy
          </Link>

          <span className="h-3 w-px bg-white/15" />

          <Link
            href="/terms-and-conditions"
            className="text-xs text-white/40 transition-colors hover:text-[#D0B17A]"
          >
            Terms & Conditions
          </Link>
        </div>

        {/* Back to top */}
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/35">
            Back to top
          </span>

          <BackToTop />
        </div>
      </div>

      {/* Development credit */}
      <div className="flex flex-col items-start justify-between gap-3 border-t border-white/[0.07] py-5 sm:flex-row sm:items-center">
        <p className="text-[11px] text-white/35">
          Crafted with care for journeys worth remembering.
        </p>

        <p className="text-[11px] text-white/40">
          Designed & Developed by{" "}
          <a
            href="https://www.amandigitalsolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#D0B17A] transition-colors hover:text-white"
          >
            Aman Digital Solutions
          </a>
        </p>
      </div>
    </div>
  );
}
