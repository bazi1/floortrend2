"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function InstallationProcess({ hideHeader = false }: { hideHeader?: boolean }) {
  const { t } = useLanguage();

  return (
    <section className="container-ft py-24">
      {!hideHeader && (
        <div className="max-w-2xl">
          <p className="eyebrow">{t.installation.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl text-charcoal dark:text-cream md:text-4xl">
            {t.installation.title}
          </h2>
          <p className="mt-4 text-charcoal/60 dark:text-cream/60">{t.installation.sub}</p>
        </div>
      )}

      <div className="relative mt-4">
        <div className="absolute left-[15px] top-2 hidden h-[calc(100%-2rem)] w-px bg-charcoal/10 dark:bg-white/10 md:block" />
        <ol className="grid gap-8 md:grid-cols-2 md:gap-x-12 md:gap-y-12">
          {t.installation.steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex gap-5 md:pl-0"
            >
              <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest font-mono text-xs text-cream">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg text-charcoal dark:text-cream">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/60 dark:text-cream/60">
                  {step.desc}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
