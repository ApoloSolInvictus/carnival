"use client";

import { useLocale } from "@/components/locale-provider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { preference, setPreference, t } = useLocale();
  return (
    <label className={`language-switcher${compact ? " language-switcher--compact" : ""}`}>
      <span className="sr-only">{t("language.label")}</span>
      <select value={preference} onChange={(event) => setPreference(event.target.value as "auto" | "es" | "en" | "it")} aria-label={t("language.label")}>
        <option value="auto">{t("language.auto")}</option>
        <option value="es">ES · {t("language.es")}</option>
        <option value="en">EN · {t("language.en")}</option>
        <option value="it">IT · Italiano</option>
      </select>
    </label>
  );
}
