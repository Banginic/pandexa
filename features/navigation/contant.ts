import {
  House,
  Users,
  GraduationCap,
  Images,
  CalendarDays,
  HandHeart,
} from "lucide-react";

export const mainNavlinks = [
  { label: "Directory", href: "/elections" },
  { label: "Batches", href: "/contact-us" },
  { label: "Gallery", href: "/support" },
  { label: "Events", href: "/support" },
  { label: "Support", href: "/support" },
];

export const mainSidelinks = [
  { label: "Home", href: "/", Icon: House },
  { label: "Directory", href: "/directory", Icon: Users },
  { label: "Batches", href: "/batches", Icon: GraduationCap },
  { label: "Gallery", href: "/gallery", Icon: Images },
  { label: "Events", href: "/events", Icon: CalendarDays },
  { label: "Support", href: "/support", Icon: HandHeart },
];
