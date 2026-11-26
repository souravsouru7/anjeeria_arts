import type { IconName } from "@/lib/site";

const paths: Record<IconName, React.ReactNode> = {
  // Brand film: frame + play + spark
  brand: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="1.5" />
      <path d="M10.5 9.8v5.4l4.5-2.7z" />
      <path d="M17.5 2.5v2.5M16.25 3.75h2.5" />
    </>
  ),
  // Product: isometric box
  product: (
    <>
      <path d="M12 3 20 7.2v9.6L12 21l-8-4.2V7.2z" />
      <path d="M4 7.2 12 11.4l8-4.2M12 11.4V21" />
      <path d="m8 5.1 8 4.2" />
    </>
  ),
  // Fashion: hanger
  fashion: (
    <>
      <path d="M12 7.2V6.4a1.9 1.9 0 1 1 1.9-1.9" />
      <path d="M12 7.2 3.2 15.6a1 1 0 0 0 .7 1.7h16.2a1 1 0 0 0 .7-1.7z" />
      <path d="M7 20h10" />
    </>
  ),
  // Corporate: building
  corporate: (
    <>
      <path d="M4 21V6.5L12 3l8 3.5V21" />
      <path d="M2.5 21h19M8.5 21v-4h7v4" />
      <path d="M8 9h1.5M14.5 9H16M8 12.5h1.5M14.5 12.5H16" />
    </>
  ),
  // AI: four-point sparkles
  ai: (
    <>
      <path d="M10 3.5c.6 3.7 2.3 5.4 6 6-3.7.6-5.4 2.3-6 6-.6-3.7-2.3-5.4-6-6 3.7-.6 5.4-2.3 6-6z" />
      <path d="M18 14.5c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3z" />
    </>
  ),
  // Influencer: person + broadcast arcs
  influencer: (
    <>
      <circle cx="10" cy="8" r="3.2" />
      <path d="M3.5 20.5c.7-3.6 3.3-5.7 6.5-5.7s5.8 2.1 6.5 5.7" />
      <path d="M17.5 5.2a4.5 4.5 0 0 1 0 5.6M19.8 3.2a7.6 7.6 0 0 1 0 9.6" />
    </>
  ),
  // Reels: vertical phone + play
  reels: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2" />
      <path d="M10.5 9.6v4.8l4-2.4z" />
      <path d="M10.5 18.5h3" />
    </>
  ),
};

export function ServiceIcon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
