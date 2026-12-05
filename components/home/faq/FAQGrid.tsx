
"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";

export interface HomeFAQ {
  _id: string;
  question: string;
  answer: string;
  category?: string;
  featured?: boolean;
  displayOrder?: number;
  status?: "active" | "draft";
}

interface FAQGridProps {
  faqs: HomeFAQ[];
}

export default function FAQGrid({ faqs }: FAQGridProps) {
  const visibleFAQs = faqs
    .filter((faq) => faq.status === undefined || faq.status === "active")
    .sort(
      (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
    )
    .slice(0, 6);

  const [openId, setOpenId] = useState<string | null>(
    visibleFAQs[0]?._id ?? null
  );

  if (visibleFAQs.length === 0) return null;

  return (
    <div className="border-t border-[#183D32]/15">
      {visibleFAQs.map((faq, index) => {
        const isOpen = openId === faq._id;
        const answerId = `faq-answer-${faq._id}`;

        return (
          <article
            key={faq._id}
            className="group border-b border-[#183D32]/15"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq._id)}
              aria-expanded={isOpen}
              aria-controls={answerId}
              className="flex w-full items-start gap-4 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#477B61] sm:gap-6 sm:py-7 lg:py-8"
            >
              <span
                aria-hidden="true"
                className={[
                  "hidden shrink-0 pt-1 font-serif text-sm transition-colors sm:block sm:w-8",
                  isOpen ? "text-[#B18A50]" : "text-[#183D32]/35",
                ].join(" ")}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="min-w-0 flex-1">
                {faq.category && (
                  <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#477B61]">
                    {faq.category}
                  </span>
                )}

                <span
                  className={[
                    "block font-serif text-xl leading-snug tracking-[-0.02em] transition-colors duration-300 sm:text-2xl lg:text-[27px]",
                    isOpen
                      ? "text-[#477B61]"
                      : "text-[#183D32] group-hover:text-[#477B61]",
                  ].join(" ")}
                >
                  {faq.question}
                </span>
              </span>

              <span
                aria-hidden="true"
                className={[
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-11 sm:w-11",
                  isOpen
                    ? "rotate-0 border-[#183D32] bg-[#183D32] text-white"
                    : "border-[#183D32]/15 text-[#183D32]/70 group-hover:border-[#477B61] group-hover:text-[#477B61]",
                ].join(" ")}
              >
                <Plus
                  size={18}
                  strokeWidth={1.5}
                  className={[
                    "transition-transform duration-300",
                    isOpen ? "rotate-45" : "",
                  ].join(" ")}
                />
              </span>
            </button>

            <div
              id={answerId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={[
                "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              ].join(" ")}
            >
              <div className="overflow-hidden">
                <div className="pb-7 pl-0 sm:pb-8 sm:pl-14">
                  <div className="max-w-2xl border-l border-[#B18A50]/70 pl-5 sm:pl-6">
                    <p className="text-sm leading-7 text-[#183D32]/70 sm:text-base sm:leading-8">
                      {faq.answer}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#477B61]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B18A50]" />
                      A little more to know
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
