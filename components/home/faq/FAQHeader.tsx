
import { MessageCircleQuestion } from "lucide-react";

export default function FAQHeader() {
  return (
    <div className="lg:sticky lg:top-28">
      <div className="mb-7 flex items-center gap-3">
        <span className="h-px w-10 bg-[#B18A50]" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#477B61]">
          A little clarity before you go
        </span>
      </div>

      <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-[#183D32]/10 bg-[#EAF0E9] text-[#477B61]">
        <MessageCircleQuestion size={23} strokeWidth={1.4} />
      </div>

      <h2
        id="faq-heading"
        className="font-serif text-[44px] font-medium leading-[1.02] tracking-[-0.04em] text-[#183D32] sm:text-5xl lg:text-[64px]"
      >
        Before the
        <br />
        journey
        <br />
        <span className="text-[#477B61]">begins.</span>
      </h2>

      <p className="mt-7 max-w-md text-sm leading-7 text-[#183D32]/65 sm:text-base sm:leading-8">
        Planning a mountain escape should feel exciting, not confusing.
        Here are a few helpful answers to make your next journey easier
        from the very beginning.
      </p>

      <div className="mt-10 flex items-center gap-4">
        <span className="font-serif text-4xl font-light text-[#B18A50]">
          01
        </span>

        <span className="h-px w-12 bg-[#183D32]/20" />

        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#183D32]/55">
          Every journey starts with a question
        </span>
      </div>
    </div>
  );
}
