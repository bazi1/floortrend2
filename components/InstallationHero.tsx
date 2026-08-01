"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function InstallationHero() {
  const { t } = useLanguage();
  return (
    <section className="container-ft pb-4 pt-40">
      <p className="eyebrow">{t.installation.eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl text-charcoal dark:text-cream md:text-5xl">
        {t.installation.title}
      </h1>
      <p className="mt-4 max-w-xl text-charcoal/60 dark:text-cream/60">{t.installation.sub}</p>
    </section>
  );
}
