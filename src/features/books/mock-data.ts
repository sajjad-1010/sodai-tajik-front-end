import type {
  Book,
  BookAccessPresentation,
  BookAccessState,
  CatalogFilter,
} from "@/types";

export const catalogFilters: CatalogFilter[] = [
  { id: "all", label: "All" },
  { id: "self-help", label: "Self-help", category: "self_help" },
  { id: "philosophy", label: "Philosophy", category: "philosophy" },
  { id: "fiction", label: "Fiction", category: "fiction" },
  { id: "history", label: "History", category: "history" },
  { id: "business", label: "Business", category: "business" },
  { id: "psychology", label: "Psychology", category: "psychology" },
];

export const accessStatePresentation: Record<
  BookAccessState,
  BookAccessPresentation
> = {
  guest: {
    state: "guest",
    badgeLabel: "Guest",
    badgeTone: "neutral",
    ctaLabel: "Sign in to buy",
    helperText: "Book information is visible, but purchase requires sign-in.",
    playerEnabled: false,
  },
  logged_in_no_purchase: {
    state: "logged_in_no_purchase",
    badgeLabel: "Available",
    badgeTone: "accent",
    ctaLabel: "Buy now",
    helperText: "The user is signed in but has not purchased access yet.",
    playerEnabled: false,
  },
  purchased: {
    state: "purchased",
    badgeLabel: "Owned",
    badgeTone: "success",
    ctaLabel: "Start listening",
    helperText: "Player access is fully enabled.",
    playerEnabled: true,
  },
  payment_pending: {
    state: "payment_pending",
    badgeLabel: "Verifying",
    badgeTone: "warning",
    ctaLabel: "Verifying payment...",
    helperText: "Payment is still pending backend confirmation.",
    playerEnabled: false,
  },
  access_expired: {
    state: "access_expired",
    badgeLabel: "Access issue",
    badgeTone: "danger",
    ctaLabel: "Retry access",
    helperText: "Show a clear human-readable access problem without raw errors.",
    playerEnabled: false,
  },
};

export const booksCatalog: Book[] = [
  {
    id: "psychology-of-money",
    slug: "the-psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    narrator: "Seth Patel",
    language: "en",
    duration: "5h 48m",
    price: "$12.99",
    coverAccent: "#1e2a3a",
    category: "psychology",
    accessState: "purchased",
    shortDescription: "Timeless lessons on wealth, greed, and happiness.",
    description:
      "A trust-building detail-page candidate with strong social proof and a natural fit for the listening experience pillar.",
    rating: 4.9,
    reviewCount: 1280,
    releaseLabel: "Popular now",
    tags: ["Money", "Habits", "Mindset"],
    reviews: [
      {
        id: "r1",
        authorName: "Liam",
        rating: 5,
        quote: "Clear, warm, and unusually re-listenable.",
        locale: "en",
      },
    ],
  },
  {
    id: "atomic-habits",
    slug: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    narrator: "M. R. Karim",
    language: "en",
    duration: "5h 35m",
    price: "$9.99",
    coverAccent: "#221a10",
    category: "self_help",
    accessState: "payment_pending",
    shortDescription: "A practical system for habits that actually stick.",
    description:
      "Useful for validating payment-pending and post-checkout verification states.",
    rating: 4.8,
    reviewCount: 980,
    releaseLabel: "Pending access",
    tags: ["Habits", "Self-help", "Productivity"],
    reviews: [
      {
        id: "r2",
        authorName: "Nika",
        rating: 5,
        quote: "Easy to return to in short listening sessions.",
        locale: "en",
      },
    ],
  },
  {
    id: "mans-search-for-meaning",
    slug: "mans-search-for-meaning",
    title: "Man's Search for Meaning",
    author: "Viktor Frankl",
    narrator: "David Rowan",
    language: "en",
    duration: "4h 45m",
    price: "$11.99",
    coverAccent: "#2a1a2a",
    category: "philosophy",
    accessState: "logged_in_no_purchase",
    shortDescription: "A concise, powerful reflection on meaning and endurance.",
    description:
      "A strong candidate for trust-focused product detail and review presentation.",
    rating: 4.7,
    reviewCount: 620,
    releaseLabel: "Editor pick",
    tags: ["Philosophy", "Meaning", "Classic"],
    reviews: [
      {
        id: "r3",
        authorName: "Arman",
        rating: 5,
        quote: "Short, heavy, and perfectly suited to audio.",
        locale: "en",
      },
    ],
  },
  {
    id: "sapiens",
    slug: "sapiens",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    narrator: "Daniel Mercer",
    language: "en",
    duration: "15h 17m",
    price: "$14.99",
    coverAccent: "#2a1a10",
    category: "history",
    accessState: "access_expired",
    shortDescription: "Big-history storytelling with a broad intellectual arc.",
    description:
      "Used as the primary example for expired or invalid access messaging.",
    rating: 4.8,
    reviewCount: 760,
    releaseLabel: "Access issue example",
    tags: ["History", "Civilization", "Ideas"],
    reviews: [
      {
        id: "r4",
        authorName: "Vera",
        rating: 4,
        quote: "Dense but rewarding in chapter-sized chunks.",
        locale: "en",
      },
    ],
  },
  {
    id: "the-power-of-now",
    slug: "the-power-of-now",
    title: "The Power of Now",
    author: "Eckhart Tolle",
    narrator: "Julian Pace",
    language: "en",
    duration: "7h 37m",
    price: "$10.99",
    coverAccent: "#1a2a1a",
    category: "self_help",
    accessState: "guest",
    shortDescription: "Reflective listening centered on presence and awareness.",
    description:
      "Acts as the guest-state reference where metadata is visible but player access is unavailable.",
    rating: 4.6,
    reviewCount: 410,
    releaseLabel: "Preview available",
    tags: ["Mindfulness", "Presence", "Wellbeing"],
    reviews: [
      {
        id: "r5",
        authorName: "Sara",
        rating: 4,
        quote: "Works best when the interface stays calm and uncluttered.",
        locale: "en",
      },
    ],
  },
  {
    id: "deep-work",
    slug: "deep-work",
    title: "Deep Work",
    author: "Cal Newport",
    narrator: "Rahim Soliev",
    language: "en",
    duration: "7h 44m",
    price: "$11.99",
    coverAccent: "#1a1a2e",
    category: "business",
    accessState: "logged_in_no_purchase",
    shortDescription: "Focus, concentration, and structured attention for modern work.",
    description:
      "A useful catalog candidate for CTA clarity and conversion-oriented layout work.",
    rating: 4.5,
    reviewCount: 530,
    releaseLabel: "Strong seller",
    tags: ["Focus", "Work", "Productivity"],
    reviews: [
      {
        id: "r6",
        authorName: "Milo",
        rating: 4,
        quote: "Straightforward enough to keep momentum in audio form.",
        locale: "en",
      },
    ],
  },
];

export const featuredBooks = booksCatalog.slice(0, 4);

export const supportedAccessStates = Object.keys(
  accessStatePresentation,
) as BookAccessState[];

export function getBookBySlug(slug: string) {
  return booksCatalog.find((book) => book.slug === slug);
}

export function getBookByAccessState(state: BookAccessState) {
  return booksCatalog.find((book) => book.accessState === state);
}
