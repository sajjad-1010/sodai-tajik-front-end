import type { PaymentVerificationScenario } from "@/types";

export const paymentVerificationScenarios: PaymentVerificationScenario[] = [
  {
    purchaseId: "purchase-pending-1",
    bookTitle: "Atomic Habits",
    amount: "$9.99",
    status: "pending_verification",
    message: "We're confirming your payment with Stripe before unlocking access.",
    steps: [
      {
        id: "submitted",
        title: "Payment submitted",
        description: "Card charged successfully.",
        status: "complete",
      },
      {
        id: "verifying",
        title: "Waiting for confirmation",
        description: "Webhook confirmation is still in progress.",
        status: "active",
      },
      {
        id: "unlock",
        title: "Access will unlock",
        description: "Library access is granted only after confirmation.",
        status: "upcoming",
      },
    ],
  },
  {
    purchaseId: "purchase-confirmed-1",
    bookTitle: "The Psychology of Money",
    amount: "$12.99",
    status: "confirmed",
    message: "Payment confirmed and access added to your library.",
    steps: [
      {
        id: "submitted",
        title: "Payment submitted",
        description: "Card charged successfully.",
        status: "complete",
      },
      {
        id: "confirmed",
        title: "Confirmed by Stripe",
        description: "Webhook received by backend.",
        status: "complete",
      },
      {
        id: "unlock",
        title: "Access unlocked",
        description: "Book is now available in the library.",
        status: "complete",
      },
    ],
  },
];
