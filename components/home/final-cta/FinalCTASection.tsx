
import FinalCTAContent from "./FinalCTAContent";
import FinalCTAVisual from "./FinalCTAVisual";

export default function FinalCTASection() {
  return (
    <section
      aria-label="Plan your next Himalayan journey"
      className="relative overflow-hidden bg-[#183D32]"
    >
      <div className="relative mx-auto grid min-h-[620px] max-w-[1600px] lg:grid-cols-2">
        <FinalCTAContent />
        <FinalCTAVisual />
      </div>
    </section>
  );
}
