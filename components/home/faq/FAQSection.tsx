
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import FAQHeader from "./FAQHeader";
import FAQGrid, { type HomeFAQ } from "./FAQGrid";

interface FAQSectionProps {
  faqs: HomeFAQ[];
}

export default function FAQSection({ faqs }: FAQSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-[#F5F5EF] py-20 sm:py-24 lg:py-32"
    >
      {/* Background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#477B61]/[0.07] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#B18A50]/[0.07] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#183D32]/10"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <FAQHeader />
          </div>

          <div className="lg:col-span-8">
            <FAQGrid faqs={faqs} />

            <div className="mt-12 flex flex-col gap-5 border-t border-[#183D32]/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-xl text-[#183D32]">
                  Still wondering about something?
                </p>

                <p className="mt-1 text-xs leading-6 text-[#183D32]/55">
                  We would be happy to help you plan your journey.
                </p>
              </div>

              <Link
                href="/faq"
                className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#183D32] py-3 pl-5 pr-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#477B61] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#477B61]"
              >
                Explore all FAQs

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
