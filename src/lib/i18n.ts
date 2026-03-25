export const supportedLocales = ["en", "fa", "ru"] as const;

export type Locale = (typeof supportedLocales)[number];
export type Direction = "ltr" | "rtl";

export function getDirectionFromLocale(locale: Locale): Direction {
  return locale === "fa" ? "rtl" : "ltr";
}
