import { ProtectedRoute } from "@/components/auth/protected-route";
import Link from "next/link";
import { LibraryList } from "@/components/library/library-list";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { libraryItems } from "@/features/library/mock-data";

export default function LibraryPage() {
  return (
    <SiteShell>
      <ProtectedRoute>
        <div className="space-y-8">
          <section className="grid gap-6 xl:grid-cols-[1fr_0.85fr]">
            <Card className="p-6 sm:p-8">
              <SectionHeading
                eyebrow="Library"
                title="Your purchased books, progress, and resume points in one place."
                description="This protected route is where ownership becomes tangible: what you bought, where you stopped, and what to play next."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Badge tone="success">Guarded route</Badge>
                <Badge tone="accent">Purchased content</Badge>
                <Badge>Session-aware</Badge>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/player/psychology-of-money">
                  <Button>Resume listening</Button>
                </Link>
                <Link href="/catalog">
                  <Button variant="secondary">Browse more books</Button>
                </Link>
              </div>
            </Card>

            <Card className="p-6">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Library Summary
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <LibraryStat label="Owned" value="12" />
                <LibraryStat label="In progress" value="1" />
                <LibraryStat label="Finished" value="3" />
              </div>
              <div className="mt-6 rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 p-4">
                <p className="font-medium text-white">Why this page matters</p>
                <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                  If ownership is unclear, users lose trust. This route is where the
                  purchase becomes visible, durable, and easy to resume.
                </p>
              </div>
            </Card>
          </section>

          <LibraryList
            items={libraryItems}
            title="Recently played"
            description="Items are grouped around progress, not generic ownership counts, so listening momentum stays obvious."
          />
        </div>
      </ProtectedRoute>
    </SiteShell>
  );
}

function LibraryStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 px-4 py-5 text-center">
      <p className="text-3xl font-semibold tracking-[-0.04em] text-[var(--color-accent)]">
        {value}
      </p>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">{label}</p>
    </div>
  );
}
