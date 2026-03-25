export type BookAccessState =
  | "guest"
  | "logged_in_no_purchase"
  | "purchased"
  | "payment_pending"
  | "access_expired";

export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  language: "fa" | "en" | "ru";
  duration: string;
  price: string;
  accessState: BookAccessState;
};

export type LibraryItem = {
  id: string;
  title: string;
  progressPercent: number;
  status: "not_started" | "in_progress" | "completed";
};
