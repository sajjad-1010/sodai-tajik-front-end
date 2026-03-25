export const supportedLocales = ["en", "fa", "ru"] as const;
export const defaultLocale = "en" as const;
export const localeStorageKey = "sodai-tajik-locale";

export type Locale = (typeof supportedLocales)[number];
export type Direction = "ltr" | "rtl";

export const localeMetadata: Record<
  Locale,
  { label: string; nativeLabel: string; direction: Direction }
> = {
  en: {
    label: "English",
    nativeLabel: "English",
    direction: "ltr",
  },
  fa: {
    label: "Persian",
    nativeLabel: "فارسی",
    direction: "rtl",
  },
  ru: {
    label: "Russian",
    nativeLabel: "Русский",
    direction: "ltr",
  },
};

export function getDirectionFromLocale(locale: Locale): Direction {
  return locale === "fa" ? "rtl" : "ltr";
}

export function isSupportedLocale(value: string): value is Locale {
  return supportedLocales.includes(value as Locale);
}

export function normalizeLocale(value: string | null | undefined): Locale {
  if (!value) {
    return defaultLocale;
  }

  return isSupportedLocale(value) ? value : defaultLocale;
}
