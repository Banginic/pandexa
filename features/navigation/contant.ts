import {
  House,
  GraduationCap,
  Images,
  CalendarDays,
  HandHeart,
  BookOpen,
  Phone,
} from "lucide-react";

export const mainNavlinks = [
  { label: "Alumni", href: "/alumini" },
  { label: "Batches", href: "/batches" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
  { label: "Blogs", href: "/blogs", Icon: BookOpen },
  { label: "Contact", href: "/contact-us", Icon: Phone },
  // { label: "Support", href: "/support" },
];

export const mainSidelinks = [
  { label: "Home", href: "/", Icon: House },
  { label: "Alumini", href: "/alumini", Icon: GraduationCap },
  { label: "Batches", href: "/batches", Icon: GraduationCap },
  { label: "Gallery", href: "/gallery", Icon: Images },
  { label: "Events", href: "/events", Icon: CalendarDays },
  { label: "Blogs", href: "/blogs", Icon: BookOpen },
  { label: "Contact", href: "/contact-us", Icon: Phone },
  // { label: "Support", href: "/support", Icon: HandHeart },
];
