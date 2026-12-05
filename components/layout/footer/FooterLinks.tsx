
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const exploreLinks = [
  { label: "Destinations", href: "/destinations" },
  { label: "Travel Packages", href: "/packages" },
  { label: "Hotels & Stays", href: "/hotels" },
  { label: "Travel Journal", href: "/blogs" },
];

const journeyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Why Shabnam Travels", href: "/#why-shabnam" },
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
  { label: "Plan Your Journey", href: "/inquiry" },
];

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D0B17A]">
        {title}
      </p>

      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-white"
            >
              <span>{link.label}</span>

              <ArrowUpRight
                size={13}
                className="text-[#D0B17A] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FooterLinks() {
  return (
    <div className="grid grid-cols-1 gap-10 min-[420px]:grid-cols-2 sm:gap-12">
      <FooterLinkColumn
        title="Explore"
        links={exploreLinks}
      />

      <FooterLinkColumn
        title="The Journey"
        links={journeyLinks}
      />
    </div>
  );
}
