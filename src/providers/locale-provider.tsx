"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultLocale,
  getDirectionFromLocale,
  localeMetadata,
  localeStorageKey,
  normalizeLocale,
  type Direction,
  type Locale,
} from "@/lib/i18n";

type LocaleContextValue = {
  locale: Locale;
  direction: Direction;
  setLocale: (locale: Locale) => void;
  locales: typeof localeMetadata;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

type LocaleProviderProps = {
  children: ReactNode;
};

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") {
      return defaultLocale;
    }

    return normalizeLocale(window.localStorage.getItem(localeStorageKey));
  });

  useEffect(() => {
    const html = document.documentElement;
    const direction = getDirectionFromLocale(locale);

    html.lang = locale;
    html.dir = direction;
    window.localStorage.setItem(localeStorageKey, locale);
  }, [locale]);

  const value = useMemo<LocaleContextValue>(() => {
    return {
      locale,
      direction: getDirectionFromLocale(locale),
      setLocale: setLocaleState,
      locales: localeMetadata,
    };
  }, [locale]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider.");
  }

  return context;
}
