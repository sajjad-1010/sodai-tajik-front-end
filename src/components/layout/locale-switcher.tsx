"use client";

import { Badge } from "@/components/ui/badge";
import { useLocale } from "@/providers/locale-provider";
import { type Locale } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export function LocaleSwitcher() {
  const { locale, direction, locales, setLocale } = useLocale();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>{direction}</Badge>
      {(
        Object.entries(locales) as Array<
          [Locale, (typeof locales)[Locale]]
        >
      ).map(([key, value]) => {
        const isActive = key === locale;

        return (
          <Button
            key={key}
            onClick={() => setLocale(key)}
            variant={isActive ? "primary" : "secondary"}
            size="sm"
            aria-pressed={isActive}
          >
            <span className="font-medium">{value.nativeLabel}</span>
          </Button>
        );
      })}
    </div>
  );
}
