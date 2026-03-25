import { notFound } from "next/navigation";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPlayerScenario } from "@/features/player-access/mock-data";
import type { PlayerScenario } from "@/types";

type PlayerPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PlayerPage({ params }: PlayerPageProps) {
  const { id } = await params;
  const scenario = getPlayerScenario(id);

  if (!scenario) {
    notFound();
  }

  return (
    <SiteShell>
      <ProtectedRoute>
        <div className="space-y-8">
        <section className="overflow-hidden">
          <Card className="overflow-hidden p-0">
            <div className="grid xl:grid-cols-[320px_1fr]">
              <div className="border-b border-[var(--color-border-subtle)] bg-black/20 px-8 py-8 xl:border-b-0 xl:border-e">
                <div
                  className="mx-auto flex h-[260px] w-[190px] items-end rounded-[28px] px-6 py-6 text-lg font-semibold text-white/70"
                  style={{ backgroundColor: "#1e2a3a" }}
                >
                  {scenario.bookTitle}
                </div>
                <div className="mt-5 text-center">
                  <p className="text-lg font-semibold text-white">
                    {scenario.bookTitle}
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    {scenario.author}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <Badge tone="success">Owned</Badge>
                    <Badge>{scenario.totalDuration}</Badge>
                  </div>
                </div>
              </div>

              <div className="flex flex-col">
                <div className="border-b border-[var(--color-border-subtle)] px-6 py-6 sm:px-8">
                  <SectionHeading
                    eyebrow="Player"
                    title="Listening experience with signed-URL resilience."
                    description="The player must feel stable even when the access URL is temporary, refreshed, or briefly interrupted."
                  />
                </div>

                <div className="flex-1 px-6 py-6 sm:px-8">
                  <p className="mb-4 text-sm font-medium uppercase tracking-[0.26em] text-[var(--color-text-muted)]">
                    Chapters
                  </p>
                  <div className="space-y-2">
                    {scenario.chapters.map((chapter) => (
                      <div
                        key={chapter.id}
                        className={[
                          "flex items-center gap-4 rounded-[18px] border px-4 py-3",
                          chapter.status === "current"
                            ? "border-[var(--color-accent)]/40 bg-[color-mix(in_srgb,var(--color-accent)_10%,transparent)]"
                            : "border-[var(--color-border-subtle)] bg-white/3",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "w-6 text-xs font-medium",
                            chapter.status === "current"
                              ? "text-[var(--color-accent)]"
                              : "text-[var(--color-text-muted)]",
                          ].join(" ")}
                        >
                          {chapter.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p
                            className={[
                              "truncate text-sm",
                              chapter.status === "current"
                                ? "font-medium text-white"
                                : "text-[var(--color-text-secondary)]",
                            ].join(" ")}
                          >
                            {chapter.title}
                          </p>
                          <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                            {chapter.duration}
                            {chapter.status === "current" ? " · playing" : ""}
                          </p>
                        </div>
                        <Badge tone={mapChapterTone(chapter.status)}>
                          {chapter.status}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--color-border-subtle)] pt-5 text-sm">
                    <span className="h-2 w-2 rounded-full bg-[#71d89a]" />
                    <span className="text-[var(--color-text-secondary)]">
                      Streaming
                    </span>
                    <span className="text-[var(--color-text-muted)]">
                      Signed URL valid for{" "}
                      <span className="text-white">
                        {scenario.signedUrlMinutesLeft} min
                      </span>
                    </span>
                    <span className="ms-auto text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                      Auto-refresh on
                    </span>
                  </div>
                </div>

                <div className="border-t border-[var(--color-border-subtle)] px-6 py-6 sm:px-8">
                  <div className="mb-4">
                    <div className="mb-2 flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                      <span>{scenario.currentTime}</span>
                      <span>Chapter playback</span>
                      <span>{scenario.totalDuration}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/8">
                      <div className="h-1.5 w-[38%] rounded-full bg-[var(--color-accent)]" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        1.0x
                      </Button>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2 lg:flex-1">
                      <Button variant="ghost" size="sm">
                        -30s
                      </Button>
                      <Button variant="ghost" size="sm">
                        -15s
                      </Button>
                      <Button size="sm">Pause</Button>
                      <Button variant="ghost" size="sm">
                        +15s
                      </Button>
                      <Button variant="ghost" size="sm">
                        +30s
                      </Button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-[var(--color-text-muted)]">
                        Volume
                      </span>
                      <div className="h-1.5 w-24 rounded-full bg-white/8">
                        <div className="h-1.5 w-[80%] rounded-full bg-[var(--color-accent)]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="space-y-5">
          <SectionHeading
            eyebrow="Player States"
            title="Silent retry is product behavior, not an error page fallback."
            description="Loading, valid playback, and retry exhaustion all need their own visible states to keep audio UX trustworthy."
          />
          <div className="grid gap-4 xl:grid-cols-3">
            <StateCard
              title="Loading"
              tone="accent"
              description="Preparing your audio by requesting a signed access URL from the backend."
            >
              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-accent)]/20 border-t-[var(--color-accent)]" />
              <ProgressBar width="30%" accent="#4f8df5" />
              <p className="mt-3 text-center text-xs text-[var(--color-text-muted)]">
                POST /player/access/:id
              </p>
            </StateCard>

            <StateCard
              title="Playing"
              tone="success"
              description="The URL is valid and the player can keep a proactive refresh window before expiry."
            >
              <div className="mb-4 flex items-center gap-2 text-sm text-[#71d89a]">
                <span className="h-2 w-2 rounded-full bg-[#71d89a]" />
                Streaming · {scenario.signedUrlMinutesLeft} min left
              </div>
              <ProgressBar width="62%" accent="var(--color-accent)" />
              <p className="mt-3 text-xs text-[var(--color-text-muted)]">
                Auto-refresh before the remaining window gets too small.
              </p>
            </StateCard>

            <StateCard
              title="401/403 Retry"
              tone="danger"
              description="Pause briefly, retry silently, and only expose a recovery UI after repeated failure."
            >
              <div className="space-y-2">
                {scenario.retrySteps.map((step) => (
                  <div
                    key={step.id}
                    className="flex items-center justify-between rounded-[14px] border border-[var(--color-border-subtle)] px-3 py-2 text-sm"
                  >
                    <span className="text-[var(--color-text-secondary)]">
                      {step.label}
                    </span>
                    <Badge tone={mapRetryTone(step.status)}>{step.status}</Badge>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#d8aea9]">
                Show user-facing error only after 3 failed retries.
              </p>
            </StateCard>
          </div>
        </section>

        <section>
          <Card className="p-6">
            <SectionHeading
              eyebrow="Silent Retry Guide"
              title="Implementation contract for signed-URL playback."
              description="This keeps player behavior aligned with the product requirement even before real backend integration exists."
            />
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              <FlowStep
                tone="accent"
                title="1. Proactive refresh"
                description="Refresh silently before expiry so the user never hits an interruption boundary in normal playback."
                code="if (urlAge > 13 * 60) refetch()"
              />
              <FlowStep
                tone="warning"
                title="2. On 401/403"
                description="Pause briefly, re-request access, and retry up to 3 times with a short delay."
                code='retry(3, 1000).then(resume)'
              />
              <FlowStep
                tone="danger"
                title="3. Final failure only"
                description="If refresh still fails, show a human-friendly recovery UI instead of raw storage or token errors."
                code='showError("Retry access")'
              />
            </div>
          </Card>
        </section>
        </div>
      </ProtectedRoute>
    </SiteShell>
  );
}

function StateCard({
  title,
  tone,
  description,
  children,
}: {
  title: string;
  tone: "accent" | "success" | "danger";
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-lg font-medium text-white">{title}</p>
        <Badge tone={mapStateTone(tone)}>{tone}</Badge>
      </div>
      <p className="mb-4 text-sm leading-6 text-[var(--color-text-secondary)]">
        {description}
      </p>
      {children}
    </Card>
  );
}

function FlowStep({
  tone,
  title,
  description,
  code,
}: {
  tone: "accent" | "warning" | "danger";
  title: string;
  description: string;
  code: string;
}) {
  return (
    <div className="rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 p-5">
      <Badge tone={tone}>{title}</Badge>
      <p className="mt-4 text-sm leading-6 text-[var(--color-text-secondary)]">
        {description}
      </p>
      <code className="mt-4 block rounded-2xl bg-black/20 px-3 py-3 text-xs text-[var(--color-text-muted)]">
        {code}
      </code>
    </div>
  );
}

function ProgressBar({
  width,
  accent,
}: {
  width: string;
  accent: string;
}) {
  return (
    <div className="h-1.5 rounded-full bg-white/8">
      <div className="h-1.5 rounded-full" style={{ width, background: accent }} />
    </div>
  );
}

function mapChapterTone(status: PlayerScenario["chapters"][number]["status"]) {
  if (status === "done") {
    return "success";
  }

  if (status === "current") {
    return "accent";
  }

  return "neutral";
}

function mapRetryTone(status: PlayerScenario["retrySteps"][number]["status"]) {
  if (status === "success") {
    return "success";
  }

  if (status === "pending") {
    return "warning";
  }

  return "neutral";
}

function mapStateTone(tone: "accent" | "success" | "danger") {
  if (tone === "success") {
    return "success";
  }

  if (tone === "danger") {
    return "danger";
  }

  return "accent";
}
