"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-full border border-charcoal/15 p-1 font-mono text-xs dark:border-white/15 ${
        compact ? "" : ""
      }`}
      role="group"
      aria-label="Language switcher"
    >
      {(["sq", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors ${
            lang === l
              ? "bg-forest text-cream"
              : "text-charcoal/60 hover:text-charcoal dark:text-cream/60 dark:hover:text-cream"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
