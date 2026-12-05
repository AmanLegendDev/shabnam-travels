
import type { LucideIcon } from "lucide-react";
import {
  Compass,
  Hotel,
  MapPin,
} from "lucide-react";

export type HeroDestination = {
  name: string;
  subtitle: string;
  image: string;
  href: string;
};

export type HeroStat = {
  value: string;
  label: string;
};

export type HeroTrustItem = {
  label: string;
  href: string;
};

export type HeroSearchTab = {
  label: string;
  icon: LucideIcon;
};

export const HERO_CONTENT = {
  eyebrow: "Discover the beauty of the Himalayas",

  title: {
    lineOne: "Find Your",
    lineTwo: "Own Kind of",
    highlight: "Escape.",
  },

  description:
    "From peaceful mountain retreats to unforgettable adventures, discover thoughtfully planned Himalayan journeys made around the way you love to travel.",

  primaryCta: {
    label: "Plan Your Journey",
    href: "/under-development",
  },

  secondaryCta: {
    label: "Explore Packages",
    href: "/under-development",
  },

  storyLabel: "Travel deeper. Feel more. Remember forever.",
} as const;

export const HERO_STATS: HeroStat[] = [
  {
    value: "Local",
    label: "Travel Perspective",
  },
  {
    value: "Curated",
    label: "Mountain Journeys",
  },
  {
    value: "Personal",
    label: "Travel Planning",
  },
];

export const HERO_DESTINATIONS: HeroDestination[] = [
  {
    name: "Shimla",
    subtitle: "Colonial Charm",
    image: "/images/hero/shimla.webp",
    href: "/destinations/shimla",
  },
  {
    name: "Manali",
    subtitle: "Mountain Adventure",
    image: "/images/hero/manali.webp",
    href: "/destinations/manali",
  },
  {
    name: "Spiti",
    subtitle: "Untouched Beauty",
    image: "/images/hero/spiti.webp",
    href: "/destinations/spiti",
  },
];

export const HERO_TRUST_ITEMS: HeroTrustItem[] = [
  {
    label: "Handpicked Destinations",
    href: "/destinations",
  },
  {
    label: "Thoughtful Stays",
    href: "/hotels",
  },
  {
    label: "Memorable Experiences",
    href: "/packages",
  },
];

export const HERO_SEARCH_TABS: HeroSearchTab[] = [
  {
    label: "Packages",
    icon: Compass,
  },
  {
    label: "Hotels",
    icon: Hotel,
  },
  {
    label: "Destinations",
    icon: MapPin,
  },
];

export const HERO_IMAGE = {
  src: "/images/hero/himalayan-hero.webp",
  alt: "A scenic Himalayan mountain valley with a winding road, pine forests and snow-covered peaks at sunrise",
} as const;
