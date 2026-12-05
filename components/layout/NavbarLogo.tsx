
import Image from "next/image";
import Link from "next/link";

export default function NavbarLogo() {
  return (
    <Link
      href="/"
      aria-label="Shabnam Travels home"
      className="group flex shrink-0 items-center gap-3"
    >
      <span className="relative flex h-[48px] w-[48px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C5A875]/30 bg-[#173D32]/[0.045] sm:h-[54px] sm:w-[54px]">
        <Image
          src="/logo.png"
          alt="Shabnam Travels"
          width={54}
          height={54}
          sizes="54px"
          priority
          className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-serif text-[19px] font-semibold tracking-[-0.035em] text-[#173D32] sm:text-[21px]">
          Shabnam
        </span>

        <span className="mt-[5px] text-[9px] font-semibold uppercase tracking-[0.29em] text-[#A68B5B] sm:text-[10px]">
          Travels
        </span>
      </span>
    </Link>
  );
}
