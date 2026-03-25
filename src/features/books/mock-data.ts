import type { Book, BookAccessState } from "@/types";

export const featuredBooks: Book[] = [
  {
    id: "psychology-of-money",
    slug: "the-psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    language: "en",
    duration: "5h 48m",
    price: "$12.99",
    accessState: "purchased",
  },
  {
    id: "atomic-habits",
    slug: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    language: "en",
    duration: "5h 35m",
    price: "$9.99",
    accessState: "payment_pending",
  },
  {
    id: "mans-search-for-meaning",
    slug: "mans-search-for-meaning",
    title: "Man's Search for Meaning",
    author: "Viktor Frankl",
    language: "en",
    duration: "4h 45m",
    price: "$11.99",
    accessState: "logged_in_no_purchase",
  },
];

export const supportedAccessStates: BookAccessState[] = [
  "guest",
  "logged_in_no_purchase",
  "purchased",
  "payment_pending",
  "access_expired",
];
