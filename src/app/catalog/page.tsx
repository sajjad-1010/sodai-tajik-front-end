import { SiteShell } from "@/components/layout/site-shell";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export default function CatalogPage() {
  return (
    <SiteShell>
      <RoutePlaceholder
        eyebrow="Catalog"
        title="Catalog route scaffolded."
        description="This route is ready for the catalog grid, filters, search structure, and access-state badges in the next phase."
      />
    </SiteShell>
  );
}
