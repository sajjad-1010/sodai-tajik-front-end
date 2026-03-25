import { Card } from "@/components/ui/card";

type PlaceholderCardProps = {
  title: string;
  description: string;
};

export function PlaceholderCard({
  title,
  description,
}: PlaceholderCardProps) {
  return (
    <Card className="p-5">
      <p className="mb-2 text-base font-medium text-white">{title}</p>
      <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
        {description}
      </p>
    </Card>
  );
}
