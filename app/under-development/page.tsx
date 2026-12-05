
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Construction,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";

export default function UnderDevelopmentPage() {
  return (
    <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#faf9f6] px-5 py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto w-full max-w-3xl text-center">
        {/* Brand label */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 shadow-sm">
          <Sparkles size={14} />
          Shabnam Travels
        </div>

        {/* Illustration */}
        <div className="relative mx-auto mb-9 flex h-40 w-40 items-center justify-center rounded-full border border-amber-200/70 bg-white shadow-[0_15px_60px_rgba(120,80,20,0.08)]">
          <div className="absolute inset-3 rounded-full border border-dashed border-amber-300" />
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-amber-50">
            <Construction
              size={48}
              strokeWidth={1.3}
              className="text-amber-700"
            />
          </div>
          <div className="absolute -right-1 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#183b35] text-white shadow-lg">
            <Compass size={19} />
          </div>
        </div>

        {/* Content */}
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-700">
          Something wonderful is coming
        </p>

        <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#183b35] sm:text-6xl">
          We're Working
          <br />
          <span className="font-serif italic font-medium text-amber-700">
            Behind the Scenes.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
          We're crafting something special for your next journey.
          This page is currently under development, but our passion
          for creating memorable travel experiences never stops.
        </p>

        {/* Status */}
        <div className="mx-auto mt-9 flex max-w-sm items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white/80 px-5 py-4 shadow-sm">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-600" />
          </span>
          <span className="text-sm font-medium text-gray-700">
            Our team is working on this page
          </span>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#183b35] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#24564c]"
          >
            <ArrowLeft size={17} />
            Back to Homepage
          </Link>

          <a
            href="https://wa.me/918580950572"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#183b35]/20 bg-white px-7 py-4 text-sm font-semibold text-[#183b35] transition hover:border-[#183b35] hover:bg-[#f5f7f5]"
          >
            <MessageCircle size={17} />
            Talk to Our Team
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Footer note */}
        <div className="mt-16 border-t border-gray-200 pt-7">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <MapPin size={15} className="text-amber-700" />
            <span>Making journeys memorable, one destination at a time.</span>
          </div>
          <p className="mt-3 text-xs tracking-wide text-gray-400">
            © {new Date().getFullYear()} Shabnam Travels. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}
