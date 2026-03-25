import { SignOutButton } from "@/components/auth/sign-out-button";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { LibraryList } from "@/components/library/library-list";
import { SiteShell } from "@/components/layout/site-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { libraryItems } from "@/features/library/mock-data";
import { profileSummary } from "@/features/profile/mock-data";

export default function ProfilePage() {
  return (
    <SiteShell>
      <ProtectedRoute>
        <div className="space-y-8">
          <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-6">
              <Card className="p-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent)] text-xl font-semibold text-[#120d06]">
                  {profileSummary.displayName.slice(0, 1)}
                </div>
                <p className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">
                  {profileSummary.displayName}
                </p>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  {profileSummary.email}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  {profileSummary.joinedLabel}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <ProfileStat
                    label="Owned"
                    value={String(profileSummary.ownedBooksCount)}
                  />
                  <ProfileStat
                    label="Finished"
                    value={String(profileSummary.completedBooksCount)}
                  />
                  <ProfileStat
                    label="Listened"
                    value={`${profileSummary.listenedHours}h`}
                  />
                </div>
              </Card>

              <Card className="p-4">
                <div className="space-y-3">
                  <ProfileAction
                    title="My library"
                    meta={`${profileSummary.ownedBooksCount} books`}
                  />
                  <ProfileAction title="Purchase history" meta="Verification aware" />
                  <ProfileAction title="Account settings" meta="Locale + security" />
                </div>
                <div className="mt-4">
                <SignOutButton />
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <SectionHeading
                eyebrow="Profile Overview"
                title="Account context and ownership should feel as polished as playback."
                description="This page ties together session-aware actions, personal stats, and a quick view into the user's purchased library."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Badge tone="success">Valid session</Badge>
                <Badge tone="accent">Library visible</Badge>
                <Badge>Logout wired</Badge>
              </div>
              <div className="mt-6 rounded-[24px] border border-[var(--color-border-subtle)] bg-white/3 p-5">
                <p className="font-medium text-white">Account UX goal</p>
                <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                  Profile should never feel detached from listening. It needs to
                  expose account state, purchases, and next actions without turning
                  into a settings dump.
                </p>
              </div>
            </Card>
          </section>

          <LibraryList
            items={libraryItems}
            title="Recently played"
            description="This mirrors the ownership summary inside profile, so the user can move from account context straight back into listening."
          />
        </div>
      </ProtectedRoute>
    </SiteShell>
  );
}

function ProfileStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border border-[var(--color-border-subtle)] bg-white/3 px-3 py-4">
      <p className="text-2xl font-semibold tracking-[-0.04em] text-[var(--color-accent)]">
        {value}
      </p>
      <p className="mt-1 text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
        {label}
      </p>
    </div>
  );
}

function ProfileAction({
  title,
  meta,
}: {
  title: string;
  meta: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[20px] border border-[var(--color-border-subtle)] px-4 py-4">
      <div>
        <p className="font-medium text-white">{title}</p>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{meta}</p>
      </div>
      <span className="text-sm text-[var(--color-accent)]">View</span>
    </div>
  );
}
