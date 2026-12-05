
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";

export default function FinalCTAContent() {
  return (
    <div className="relative z-10 flex items-center px-6 py-20 sm:px-10 lg:px-14 xl:px-20">
      <div className="max-w-xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-[#D0B17A]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D0B17A] sm:text-[11px]">
            Your Next Chapter
          </span>
        </div>

        <h2 className="font-serif text-[clamp(2.8rem,5vw,5rem)] font-medium leading-[1.02] tracking-[-0.045em] text-[#FAF8F2]">
          The mountains
          <br />
          are calling.
          <span className="mt-2 block text-[#D0B17A]">
            Let&apos;s answer.
          </span>
        </h2>

        <p className="mt-7 max-w-lg text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
          From the first idea to the open road, let&apos;s make room
          for the places you&apos;ve been dreaming about. Your next
          Himalayan journey starts with a conversation.
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/inquiry"
            className="group inline-flex w-fit items-center gap-4 rounded-full bg-[#D0B17A] py-3 pl-6 pr-3 text-sm font-semibold text-[#183D32] transition-all duration-300 hover:bg-[#FAF8F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D0B17A]"
          >
            Start Planning

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#183D32] text-[#FAF8F2] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </Link>

          <Link
            href="/destinations"
            className="group inline-flex w-fit items-center gap-2 px-2 py-3 text-sm font-medium text-white/75 transition-colors duration-300 hover:text-[#D0B17A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D0B17A]"
          >
            <Compass
              size={17}
              className="text-[#D0B17A]"
              aria-hidden="true"
            />

            Explore Destinations

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-12 flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D0B17A]" />

          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
            Discover · Wander · Remember
          </span>
        </div>
      </div>
    </div>
  );
}
