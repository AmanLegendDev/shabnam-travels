
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function FooterBrand() {
  return (
    <div className="max-w-md">
      {/* Brand identity */}
      <Link
        href="/"
        className="group inline-flex items-center gap-4"
        aria-label="Shabnam Travels home"
      >
        <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full bg-[#FAF9F5] p-2.5">
          <Image
            src="/logo.png"
            alt="Shabnam Travels"
            width={64}
            height={64}
            sizes="64px"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-col">
          <span className="font-serif text-[23px] font-medium leading-none tracking-[-0.035em] text-white">
            Shabnam
          </span>

          <span className="mt-1 font-serif text-[23px] font-medium leading-none tracking-[-0.035em] text-[#D0B17A]">
            Travels
          </span>

          <span className="mt-2 text-[8px] font-medium uppercase tracking-[0.25em] text-white/45">
            Discover · Experience · Remember
          </span>
        </div>
      </Link>

      {/* Brand description */}
      <p className="mt-8 max-w-sm text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
        Discover the beauty of the Himalayas through thoughtfully
        planned journeys, beautiful destinations and experiences
        worth remembering.
      </p>

      {/* Brand statement */}
      <div className="mt-8 border-l border-[#B18A50] pl-5">
        <p className="font-serif text-xl italic leading-8 text-white/85">
          “Find your mountains. Discover your story.”
        </p>
      </div>

      {/* WhatsApp and inquiry */}
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link
          href="https://wa.me/918580950572?text=Hello%20Shabnam%20Travels%2C%20I%27d%20like%20to%20plan%20a%20trip."
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors duration-300 hover:text-[#D0B17A]"
        >
          WhatsApp us

          <ArrowUpRight
            size={16}
            className="text-[#D0B17A] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>

        <Link
          href="/inquiry"
          className="group inline-flex items-center gap-2 text-sm font-medium text-white/55 transition-colors duration-300 hover:text-white"
        >
          Plan a journey

          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
}
