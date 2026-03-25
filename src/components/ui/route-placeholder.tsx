import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

type RoutePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function RoutePlaceholder({
  eyebrow,
  title,
  description,
}: RoutePlaceholderProps) {
  return (
    <Card className="px-6 py-10 sm:px-8">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
    </Card>
  );
}
