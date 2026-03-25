import type { PlayerScenario } from "@/types";

export const playerScenarios: PlayerScenario[] = [
  {
    bookId: "psychology-of-money",
    bookTitle: "The Psychology of Money",
    author: "Morgan Housel",
    totalDuration: "5h 48m",
    currentTime: "1:22:14",
    signedUrlMinutesLeft: 12,
    state: "playing",
    chapters: [
      { id: "c1", number: 1, title: "No One's Crazy", duration: "18m", status: "done" },
      { id: "c2", number: 2, title: "Luck & Risk", duration: "22m", status: "done" },
      { id: "c3", number: 3, title: "Never Enough", duration: "31m", status: "current" },
      { id: "c4", number: 4, title: "Confounding Compounding", duration: "28m", status: "upcoming" },
    ],
    retrySteps: [
      { id: "attempt-1", label: "Attempt 1", status: "success" },
      { id: "attempt-2", label: "Attempt 2", status: "pending" },
      { id: "attempt-3", label: "Attempt 3", status: "idle" },
    ],
  },
  {
    bookId: "sapiens",
    bookTitle: "Sapiens",
    author: "Yuval Noah Harari",
    totalDuration: "15h 17m",
    currentTime: "0:00:00",
    signedUrlMinutesLeft: 0,
    state: "failed",
    chapters: [
      { id: "c1", number: 1, title: "Cognitive Revolution", duration: "41m", status: "upcoming" },
    ],
    retrySteps: [
      { id: "attempt-1", label: "Attempt 1", status: "success" },
      { id: "attempt-2", label: "Attempt 2", status: "pending" },
      { id: "attempt-3", label: "Attempt 3", status: "idle" },
    ],
  },
];

export function getPlayerScenario(bookId: string) {
  return playerScenarios.find((scenario) => scenario.bookId === bookId);
}
