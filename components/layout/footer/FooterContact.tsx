
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/918580950572?text=Hello%20Shabnam%20Travels%2C%20I%27d%20like%20to%20plan%20a%20trip.";

export default function FooterContact() {
  return (
    <div>
      {/* Heading */}
      <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D0B17A]">
        Let&apos;s Connect
      </p>

      <h3 className="font-serif text-2xl leading-tight text-white">
        Let&apos;s plan
        <span className="block italic text-[#D0B17A]">
          your next escape.
        </span>
      </h3>

      <p className="mt-4 max-w-xs text-sm leading-7 text-white/55">
        Have a destination in mind? Get in touch and let&apos;s
        start planning a journey that feels right for you.
      </p>

      {/* Contact details */}
      <div className="mt-8 space-y-6">
        {/* Location */}
        <div className="flex gap-3">
          <MapPin
            aria-hidden="true"
            className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#D0B17A]"
            strokeWidth={1.5}
          />

          <div>
            <p className="text-xs font-semibold text-white/85">
              Our Location
            </p>

            <p className="mt-1.5 text-xs leading-6 text-white/55">
              Dhalli, Shimla,
              <br />
              Himachal Pradesh, India
            </p>
          </div>
        </div>

        {/* Phone */}
        <a
          href="tel:+918580950572"
          className="group flex gap-3"
        >
          <Phone
            aria-hidden="true"
            className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#D0B17A]"
            strokeWidth={1.5}
          />

          <div>
            <p className="text-xs font-semibold text-white/85 transition-colors group-hover:text-[#D0B17A]">
              Call us
            </p>

            <p className="mt-1.5 text-xs text-white/55 transition-colors group-hover:text-white/85">
              +91 85809 50572
            </p>
          </div>
        </a>

        {/* WhatsApp */}
        <Link
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex gap-3"
        >
          <MessageCircle
            aria-hidden="true"
            className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#D0B17A]"
            strokeWidth={1.5}
          />

          <div>
            <p className="text-xs font-semibold text-white/85 transition-colors group-hover:text-[#D0B17A]">
              WhatsApp
            </p>

            <p className="mt-1.5 text-xs text-white/55 transition-colors group-hover:text-white/85">
              Chat with our team
            </p>
          </div>
        </Link>
      </div>

      {/* CTA */}
      <Link
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-9 inline-flex items-center gap-3 border-b border-white/20 pb-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:border-[#D0B17A]"
      >
        Start a conversation

        <ArrowUpRight
          size={16}
          className="text-[#D0B17A] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>
    </div>
  );
}
