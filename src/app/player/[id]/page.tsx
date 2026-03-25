import { SiteShell } from "@/components/layout/site-shell";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

type PlayerPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PlayerPage({ params }: PlayerPageProps) {
  const { id } = await params;

  return (
    <SiteShell>
      <RoutePlaceholder
        eyebrow="Player"
        title={`Player route ready for item "${id}".`}
        description="This route is reserved for the signed-URL player experience, including loading, silent retry, and recovery states."
      />
    </SiteShell>
  );
}
