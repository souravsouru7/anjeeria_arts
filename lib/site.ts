export const site = {
  name: "ANJEERA ARTS",
  tagline: "Creative stories. Stronger brands.",
  description:
    "ANJEERA ARTS is a creative digital agency in Hyderabad producing promotional videos, reels and digital content that help brands stand out.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: "+91 97015 97297",
  phoneHref: "tel:+919701597297",
  whatsappHref:
    "https://wa.me/919701597297?text=" +
    encodeURIComponent("Hi ANJEERA ARTS, I'd like to discuss a project."),
  email: "anjeeraarts86@gmail.com",
  emailHref: "mailto:anjeeraarts86@gmail.com",
  address: "House No. 112, Phase No. 2, Kamalapur Colony, Yousufguda, Hyderabad",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "House No. 112, Phase No. 2, Kamalapur Colony, Yousufguda, Hyderabad, Telangana",
    ),
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export type IconName =
  | "brand"
  | "product"
  | "fashion"
  | "corporate"
  | "ai"
  | "influencer"
  | "reels";

export const services: {
  slug: string;
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    slug: "brand-promotion-video",
    title: "Brand Promotion Video",
    description:
      "Videos that introduce a brand, communicate its identity and build brand awareness.",
    icon: "brand",
  },
  {
    slug: "product-promotional-video",
    title: "Product Promotional Video",
    description: "Product-focused videos showing features, benefits and use cases.",
    icon: "product",
  },
  {
    slug: "fashion-lifestyle-promotion",
    title: "Fashion & Lifestyle Promotion",
    description: "Visual promotional content for fashion, beauty and lifestyle brands.",
    icon: "fashion",
  },
  {
    slug: "corporate-promotional-video",
    title: "Corporate Promotional Video",
    description:
      "Company profiles, business presentations, workplace culture and corporate stories.",
    icon: "corporate",
  },
  {
    slug: "ai-generated-promotional-video",
    title: "AI-Generated Promotional Video",
    description: "AI-assisted concepts, visuals and promotional storytelling.",
    icon: "ai",
  },
  {
    slug: "influencer-promotion",
    title: "Influencer Promotion",
    description:
      "Influencer-led promotional content and creator collaboration campaigns.",
    icon: "influencer",
  },
  {
    slug: "instagram-social-media-reels",
    title: "Instagram & Social Media Reels",
    description:
      "Short-form vertical videos and social-first content for digital platforms.",
    icon: "reels",
  },
];

export const values = [
  {
    title: "Creative concepts",
    body: "Every piece starts with an idea built around your brand, not a template.",
  },
  {
    title: "Brand-focused storytelling",
    body: "We shape the story around who you are and what your audience needs to hear.",
  },
  {
    title: "Video-led promotion",
    body: "Motion is at the centre of what we make: films, reels and visual campaigns.",
  },
  {
    title: "Social-first content",
    body: "Formats, pacing and framing designed for the platforms people actually scroll.",
  },
];
