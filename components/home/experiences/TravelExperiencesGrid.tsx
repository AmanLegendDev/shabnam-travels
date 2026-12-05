
import Image from "next/image";
import {
  ArrowUpRight,
  Compass,
  Mountain,
  UtensilsCrossed,
} from "lucide-react";

const EXPERIENCES = [
  {
    number: "01",
    title: "Into the Mountains",
    category: "Adventure & Discovery",
    description:
      "Follow winding mountain roads, discover breathtaking valleys and find new perspectives in the heart of the Himalayas.",
    image: "/images/experiences/mountain-adventures.webp",
    icon: Mountain,
    featured: true,
  },
  {
    number: "02",
    title: "Slow Mountain Living",
    category: "Peace & Nature",
    description:
      "Picture peaceful mornings, forest trails, fresh mountain air and time to simply enjoy being away.",
    image: "/images/experiences/slow-mountain-moments.webp",
    icon: Compass,
    featured: false,
  },
  {
    number: "03",
    title: "Flavours of Himachal",
    category: "Food & Local Culture",
    description:
      "Get closer to the region through its traditional food, local culture, warm hospitality and everyday stories.",
    image: "/images/experiences/local-flavours-culture.webp",
    icon: UtensilsCrossed,
    featured: false,
  },
] as const;

export default function TravelExperiencesGrid() {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
      {/* Featured experience */}
      <div className="lg:col-span-7">
        <ExperienceCard
          experience={EXPERIENCES[0]}
          featured
        />
      </div>

      {/* Supporting experiences */}
      <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        {EXPERIENCES.slice(1).map((experience) => (
          <div
            key={experience.number}
            className="min-h-[280px] lg:min-h-[296px]"
          >
            <ExperienceCard experience={experience} />
          </div>
        ))}
      </div>
    </div>
  );
}

type Experience = (typeof EXPERIENCES)[number];

interface ExperienceCardProps {
  experience: Experience;
  featured?: boolean;
}

function ExperienceCard({
  experience,
  featured = false,
}: ExperienceCardProps) {
  const Icon = experience.icon;

  return (
    <article
      className={[
        "group relative isolate h-full min-h-[310px] overflow-hidden rounded-[26px] bg-[#102D24] sm:rounded-[30px]",
        "shadow-[0_24px_65px_rgba(0,0,0,0.18)]",
        featured
          ? "min-h-[450px] sm:min-h-[540px] lg:min-h-[620px]"
          : "lg:min-h-[296px]",
      ].join(" ")}
    >
      {/* Image */}
      <Image
        src={experience.image}
        alt={`${experience.title} in Himachal Pradesh`}
        fill
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 58vw"
            : "(max-width: 1024px) 100vw, 42vw"
        }
        className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07] motion-reduce:transform-none"
      />

      {/* Image overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#102D24] via-[#102D24]/50 to-[#102D24]/10"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#102D24]/25 to-transparent"
      />

      {/* Top details */}
      <div className="absolute inset-x-5 top-5 flex items-center justify-between sm:inset-x-7 sm:top-7">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#102D24]/35 text-[#D0B17A] backdrop-blur-md">
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </span>

        <span className="font-serif text-sm tracking-widest text-white/65">
          {experience.number}
        </span>
      </div>

      {/* Content */}
      <div
        className={[
          "absolute inset-x-0 bottom-0",
          featured ? "p-6 sm:p-8 lg:p-9" : "p-5 sm:p-6",
        ].join(" ")}
      >
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-[#D0B17A]" />

          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#D0B17A]">
            {experience.category}
          </p>
        </div>

        <h3
          className={[
            "max-w-xl font-serif font-medium leading-[0.98] tracking-[-0.035em] text-white",
            featured
              ? "text-4xl sm:text-5xl lg:text-[58px]"
              : "text-3xl sm:text-4xl",
          ].join(" ")}
        >
          {experience.title}
        </h3>

        <p
          className={[
            "mt-4 max-w-xl leading-7 text-white/70",
            featured ? "text-sm sm:text-base" : "text-xs sm:text-sm",
          ].join(" ")}
        >
          {experience.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/55">
            Discover the feeling
          </span>

          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F2] text-[#173D32] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#D0B17A]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Hover border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[26px] border border-white/0 transition-colors duration-500 group-hover:border-white/25 sm:rounded-[30px]"
      />
    </article>
  );
}
