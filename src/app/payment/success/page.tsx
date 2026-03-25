import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { paymentVerificationScenarios } from "@/features/purchase/mock-data";
import type { PaymentVerificationScenario } from "@/types";

export default function PaymentSuccessPage() {
  const pendingScenario = paymentVerificationScenarios.find(
    (scenario) => scenario.status === "pending_verification",
  );
  const confirmedScenario = paymentVerificationScenarios.find(
    (scenario) => scenario.status === "confirmed",
  );

  if (!pendingScenario || !confirmedScenario) {
    return null;
  }

  return (
    <SiteShell>
      <div className="space-y-8">
        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <Card className="p-6 sm:p-8">
            <SectionHeading
              eyebrow="Payment Success"
              title="Verification comes before access."
              description="After Stripe returns to the app, access stays pending until the backend confirms the payment. This avoids fake success states that feel like bugs."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge tone="warning">pending_verification first</Badge>
              <Badge tone="accent">poll backend</Badge>
              <Badge>no fake access unlock</Badge>
            </div>
            <div className="mt-6 rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 p-5">
              <p className="font-medium text-white">Product rule</p>
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                The page must not say &quot;Access activated&quot; immediately after Stripe
                redirect. It should show a pending verification state, continue
                polling, and transition only after backend confirmation.
              </p>
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
              Flow Summary
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <SummaryBlock label="1" title="Redirect" />
              <SummaryBlock label="2" title="Verify" />
              <SummaryBlock label="3" title="Unlock" />
            </div>
            <div className="mt-6 rounded-[24px] border border-[var(--color-border-subtle)] bg-black/15 p-4">
              <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
                This route now holds both the waiting and confirmed states so the
                UX contract is explicit before real polling is wired up.
              </p>
            </div>
          </Card>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <VerificationCard
            scenario={pendingScenario}
            title="Pending verification"
            tone="warning"
            action={
              <Button variant="secondary" fullWidth disabled>
                Access will unlock automatically
              </Button>
            }
          />

          <VerificationCard
            scenario={confirmedScenario}
            title="Confirmed access"
            tone="success"
            action={
              <div className="flex flex-wrap gap-3">
                <Link href="/library" className="flex-1 min-w-[160px]">
                  <Button fullWidth>Open library</Button>
                </Link>
                <Link
                  href="/player/psychology-of-money"
                  className="flex-1 min-w-[160px]"
                >
                  <Button variant="secondary" fullWidth>
                    Start listening
                  </Button>
                </Link>
              </div>
            }
          />
        </section>
      </div>
    </SiteShell>
  );
}

function VerificationCard({
  scenario,
  title,
  tone,
  action,
}: {
  scenario: PaymentVerificationScenario;
  title: string;
  tone: "warning" | "success";
  action: React.ReactNode;
}) {
  const isPending = tone === "warning";

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
            {title}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">
            {scenario.bookTitle}
          </h2>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            {scenario.amount} · {scenario.purchaseId}
          </p>
        </div>
        <Badge tone={tone}>{scenario.status}</Badge>
      </div>

      <div
        className={[
          "mb-5 rounded-[24px] border p-4",
          isPending
            ? "border-[#5a3d12] bg-[#261b0d]"
            : "border-[#1f5232] bg-[#101d13]",
        ].join(" ")}
      >
        <div className="flex items-start gap-3">
          {isPending ? (
            <div className="mt-1 h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-accent)]/20 border-t-[var(--color-accent)]" />
          ) : (
            <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#71d89a] text-[10px] font-bold text-[#0d2b1a]">
              ✓
            </div>
          )}
          <div>
            <p
              className={[
                "font-medium",
                isPending ? "text-[#f0b24b]" : "text-[#71d89a]",
              ].join(" ")}
            >
              {scenario.message}
            </p>
            <p
              className={[
                "mt-2 text-sm leading-6",
                isPending ? "text-[#d7b378]" : "text-[#9fd4ae]",
              ].join(" ")}
            >
              {isPending
                ? "Do not show library/player access until verification finishes."
                : "This is the first moment where access-confirmed actions are allowed."}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {scenario.steps.map((step, index) => (
          <div key={step.id}>
            <div className="flex items-start gap-3">
              <StepDot status={step.status} />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-white">{step.title}</p>
                <p className="mt-1 text-sm leading-6 text-[var(--color-text-secondary)]">
                  {step.description}
                </p>
              </div>
            </div>
            {index < scenario.steps.length - 1 ? (
              <div className="ms-[13px] mt-2 h-5 border-s border-dashed border-[var(--color-border-subtle)]" />
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-6">{action}</div>
    </Card>
  );
}

function StepDot({
  status,
}: {
  status: PaymentVerificationScenario["steps"][number]["status"];
}) {
  const styles =
    status === "complete"
      ? "border-[#1f5232] bg-[#101d13] text-[#71d89a]"
      : status === "active"
        ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[#120d06]"
        : "border-[var(--color-border-subtle)] bg-white/3 text-[var(--color-text-muted)]";

  return (
    <div
      className={`mt-1 flex h-7 w-7 flex-none items-center justify-center rounded-full border text-xs font-semibold ${styles}`}
    >
      {status === "complete" ? "✓" : status === "active" ? "…" : "3"}
    </div>
  );
}

function SummaryBlock({ label, title }: { label: string; title: string }) {
  return (
    <div className="rounded-[20px] border border-[var(--color-border-subtle)] bg-white/3 px-4 py-4 text-center">
      <p className="text-2xl font-semibold tracking-[-0.04em] text-[var(--color-accent)]">
        {label}
      </p>
      <p className="mt-2 text-sm text-white">{title}</p>
    </div>
  );
}
