
import FooterBrand from "./FooterBrand";
import FooterContact from "./FooterContact";
import FooterLinks from "./FooterLinks";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#183D32] text-white">
      {/* Ambient decorative elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full border border-white/[0.045]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-[260px] w-[260px] rounded-full border border-white/[0.045]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 h-[400px] w-[400px] rounded-full bg-[#B18A50]/[0.035] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
          {/* Brand */}
          <div className="lg:col-span-5">
            <FooterBrand />
          </div>

          {/* Navigation */}
          <div className="lg:col-span-4">
            <FooterLinks />
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <FooterContact />
          </div>
        </div>

        {/* Bottom footer */}
        <FooterBottom />
      </div>
    </footer>
  );
}
