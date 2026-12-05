
import {
  Compass,
  Hotel,
  HelpCircle,
  Info,
  Mail,
  Package,
  Home,
  BookOpen,
  Star,
} from "lucide-react";

export const NAV_ITEMS = [
  {
    label: "Home",
    href: "/",
    icon: Home,
    hasMegaMenu: false,
  },
  {
    label: "Destinations",
    href: "/under-development",
    icon: Compass,
    hasMegaMenu: true,
  },
  {
    label: "Packages",
    href: "/under-development",
    icon: Package,
    hasMegaMenu: false,
  },
  
  {
    label: "Reviews",
    href: "/under-development",
    icon: Star,
    hasMegaMenu: false,
  },
  {
    label: "Blogs",
    href: "/under-development",
    icon: BookOpen,
    hasMegaMenu: false,
  },
  {
    label: "FAQs",
    href: "/under-development",
    icon: HelpCircle,
    hasMegaMenu: false,
  },
  {
    label: "About",
    href: "/under-development",
    icon: Info,
    hasMegaMenu: false,
  },
  {
    label: "Contact",
    href: "/under-development",
    icon: Mail,
    hasMegaMenu: false,
  },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
