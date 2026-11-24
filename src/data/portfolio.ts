export const WHATSAPP_NUMBER = "923360262204";

export function getWhatsAppUrl(customText?: string): string {
  const message =
    customText ??
    "Hi Haziq! I'm interested in ordering AI UGC video ads for my brand. Can we discuss details?";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
] as const;

export const TRUST_ITEMS = [
  "9:16 Reels / TikTok / Shorts ready",
  "Fast turnaround",
  "Unlimited hook testing",
] as const;

export const SKILLS = [
  "UGC Scriptwriting",
  "AI Video",
  "Hook Testing",
  "Product Demos",
  "Captions and Editing",
  "9:16 Ads",
] as const;

export type AdType = "Testimonial" | "Unboxing" | "Problem-Solution" | "App Demo";

export const AD_TYPE_FILTERS: readonly ("All" | AdType)[] = [
  "All",
  "Testimonial",
  "Unboxing",
  "Problem-Solution",
  "App Demo",
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "message" | "package" | "sparkles" | "smartphone" | "layers" | "captions";
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "testimonial",
    title: "Testimonial Ads",
    description: "Review-style videos with a strong first-3-seconds hook.",
    icon: "message",
  },
  {
    id: "unboxing",
    title: "Unboxing Ads",
    description: "Product reveal videos with ASMR-style sound.",
    icon: "package",
  },
  {
    id: "problem-solution",
    title: "Problem-Solution Ads",
    description: "Relatable pain point, then the product as the fix.",
    icon: "sparkles",
  },
  {
    id: "app-demo",
    title: "App Demo Ads",
    description: "Review-style walkthroughs for apps and SaaS.",
    icon: "smartphone",
  },
  {
    id: "hook-variations",
    title: "Hook Variations",
    description: "Multiple 4–5 second hook tests for the same ad.",
    icon: "layers",
  },
  {
    id: "scripts-captions",
    title: "Scripts and Captions",
    description: "Conversion-focused copy, platform-safe wording, Roman Urdu or English.",
    icon: "captions",
  },
];

export interface WorkItem {
  id: string;
  brand: string;
  subtitle: string;
  adType: AdType;
  duration: string;
  hookNote: string;
}

export const WORK_ITEMS: readonly WorkItem[] = [
  {
    id: "glow-lab",
    brand: "Glow Lab",
    subtitle: "Skincare testimonial ad",
    adType: "Testimonial",
    duration: "0:24",
    hookNote: "First-3-second skin-texture close-up + authentic routine review.",
  },
  {
    id: "stride-co",
    brand: "Stride.co",
    subtitle: "Sneaker unboxing ad",
    adType: "Unboxing",
    duration: "0:19",
    hookNote: "Crisp ASMR box reveal with on-foot comfort breakdown.",
  },
  {
    id: "pennywise",
    brand: "Pennywise",
    subtitle: "Budget app review & demo ad",
    adType: "App Demo",
    duration: "0:28",
    hookNote: "Relatable paycheck hook transitioning into live app walkthrough.",
  },
  {
    id: "fuel-up",
    brand: "Fuel Up",
    subtitle: "Protein shake problem-solution ad",
    adType: "Problem-Solution",
    duration: "0:22",
    hookNote: "Chalky shake frustration solved with smooth post-workout mix.",
  },
  {
    id: "forge-studio",
    brand: "Forge Studio",
    subtitle: "Leather bomber jacket ad",
    adType: "Unboxing",
    duration: "0:21",
    hookNote: "Tactile leather reveal and fit check built for TikTok & Reels.",
  },
  {
    id: "skincare-brands",
    brand: "Skincare Brands",
    subtitle: "CC cream minis ad",
    adType: "Testimonial",
    duration: "0:26",
    hookNote: "Travel-size shade match testimonial with natural-light finish.",
  },
];

export const STEPS = [
  {
    number: "01",
    title: "Send your product and brief.",
    detail: "Share your product link, target audience, and any key selling points.",
  },
  {
    number: "02",
    title: "I write the script and hook.",
    detail: "Scroll-stopping opening lines and conversion-focused UGC copy.",
  },
  {
    number: "03",
    title: "I generate and edit the video in AI UGC style.",
    detail: "Natural pacing, native captions, sound design, and clean cuts.",
  },
  {
    number: "04",
    title: "You get a ready-to-post 9:16 ad, with revisions.",
    detail: "Delivered ready for Reels, TikTok, and Shorts with fast tweaks.",
  },
] as const;