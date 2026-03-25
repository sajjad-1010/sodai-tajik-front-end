import { SiteShell } from "@/components/layout/site-shell";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

type BookDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BookDetailPage({
  params,
}: BookDetailPageProps) {
  const { slug } = await params;

  return (
    <SiteShell>
      <RoutePlaceholder
        eyebrow="Book Detail"
        title={`Book detail route ready for "${slug}".`}
        description="This route will render the trust-focused detail page with all 5 access states from the design brief."
      />
    </SiteShell>
  );
}
