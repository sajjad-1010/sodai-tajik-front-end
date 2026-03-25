import type { Locale } from "@/lib/i18n";

export type BookAccessState =
  | "guest"
  | "logged_in_no_purchase"
  | "purchased"
  | "payment_pending"
  | "access_expired";

export type BookCategory =
  | "self_help"
  | "philosophy"
  | "fiction"
  | "history"
  | "business"
  | "psychology";

export type Review = {
  id: string;
  authorName: string;
  rating: number;
  quote: string;
  locale: Locale;
};

export type Book = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  author: string;
  narrator: string;
  language: Locale;
  duration: string;
  price: string;
  coverAccent: string;
  category: BookCategory;
  accessState: BookAccessState;
  shortDescription: string;
  description: string;
  rating: number;
  reviewCount: number;
  releaseLabel: string;
  tags: string[];
  reviews: Review[];
};

export type CatalogFilter = {
  id: string;
  label: string;
  category?: BookCategory;
};

export type BookAccessPresentation = {
  state: BookAccessState;
  badgeLabel: string;
  badgeTone: "neutral" | "accent" | "success" | "warning" | "danger";
  ctaLabel: string;
  helperText: string;
  playerEnabled: boolean;
};

export type LibraryItem = {
  id: string;
  bookId: string;
  title: string;
  author: string;
  progressPercent: number;
  timeLeft: string;
  status: "not_started" | "in_progress" | "completed";
  lastPlayedLabel: string;
};

export type ProfileSummary = {
  id: string;
  displayName: string;
  email: string;
  joinedLabel: string;
  ownedBooksCount: number;
  completedBooksCount: number;
  listenedHours: number;
};

export type PaymentVerificationStatus =
  | "pending_verification"
  | "confirmed"
  | "failed";

export type PaymentStep = {
  id: string;
  title: string;
  description: string;
  status: "complete" | "active" | "upcoming";
};

export type PaymentVerificationScenario = {
  purchaseId: string;
  bookTitle: string;
  amount: string;
  status: PaymentVerificationStatus;
  message: string;
  steps: PaymentStep[];
};

export type PlayerChapter = {
  id: string;
  number: number;
  title: string;
  duration: string;
  status: "done" | "current" | "upcoming";
};

export type PlayerRetryStep = {
  id: string;
  label: string;
  status: "idle" | "success" | "pending";
};

export type PlayerScenario = {
  bookId: string;
  bookTitle: string;
  author: string;
  totalDuration: string;
  currentTime: string;
  signedUrlMinutesLeft: number;
  state: "loading" | "playing" | "refreshing" | "failed";
  chapters: PlayerChapter[];
  retrySteps: PlayerRetryStep[];
};

export type SessionStatus =
  | "valid_session"
  | "expired_access_token"
  | "expired_refresh_token"
  | "logged_out";

export type AuthScenario = {
  status: SessionStatus;
  description: string;
  isAuthenticated: boolean;
};
