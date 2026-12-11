"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getTranslation, resolveLocale, type Locale, type LocalePreference, type TranslationKey } from "@/lib/i18n";

type LocaleContextValue = {
  locale: Locale;
  preference: LocalePreference;
  setPreference: (preference: LocalePreference) => void;
  t: (key: TranslationKey, values?: Record<string, string | number>) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);
const storageKey = "carnival-language";

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<LocalePreference>("auto");
  const [locale, setLocale] = useState<Locale>("es");

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    const saved: LocalePreference = stored === "es" || stored === "en" || stored === "it" ? stored : "auto";
    const detected = resolveLocale(window.navigator.languages?.[0] || window.navigator.language);
    setPreferenceState(saved);
    setLocale(saved === "auto" ? detected : saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setPreference(nextPreference: LocalePreference) {
    window.localStorage.setItem(storageKey, nextPreference);
    setPreferenceState(nextPreference);
    const detected = resolveLocale(window.navigator.languages?.[0] || window.navigator.language);
    setLocale(nextPreference === "auto" ? detected : nextPreference);
  }

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    preference,
    setPreference,
    t: (key, values) => getTranslation(locale, key, values),
  }), [locale, preference]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}
