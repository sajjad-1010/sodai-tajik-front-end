import type { LibraryItem } from "@/types";

export const libraryItems: LibraryItem[] = [
  {
    id: "library-1",
    bookId: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    progressPercent: 62,
    timeLeft: "2h 14m left",
    status: "in_progress",
    lastPlayedLabel: "Last played 2 hours ago",
  },
  {
    id: "library-2",
    bookId: "mans-search-for-meaning",
    title: "Man's Search for Meaning",
    author: "Viktor Frankl",
    progressPercent: 100,
    timeLeft: "Completed",
    status: "completed",
    lastPlayedLabel: "Finished last week",
  },
  {
    id: "library-3",
    bookId: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    progressPercent: 0,
    timeLeft: "Not started",
    status: "not_started",
    lastPlayedLabel: "Added today",
  },
];
