export const siteConfig = {
  name: "sodai tajik",
  defaultLocale: "en",
  defaultDirection: "ltr",
  tagline: "Premium audiobook frontend scaffold",
} as const;

export const appRoutes = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
  { href: "/books/the-psychology-of-money", label: "Book Detail" },
  { href: "/library", label: "Library" },
  { href: "/player/psychology-of-money", label: "Player" },
  { href: "/profile", label: "Profile" },
  { href: "/payment/success", label: "Payment" },
] as const;

export const productPillars = [
  {
    title: "Discovery",
    description: "Landing and catalog flows will be built on this route scaffold next.",
  },
  {
    title: "Trust",
    description: "Book detail and payment verification routes are reserved and ready.",
  },
  {
    title: "Listening",
    description: "Player and library routes are scaffolded for signed-URL playback flows.",
  },
] as const;
