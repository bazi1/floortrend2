"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function FAQAccordion() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="container-ft py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">{t.faq.eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl text-charcoal dark:text-cream md:text-4xl">
          {t.faq.title}
        </h2>
      </div>

      <div className="mx-auto mt-12 max-w-2xl divide-y divide-charcoal/10 dark:divide-white/10">
        {t.faq.items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="py-2">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span className="font-display text-cream text-charcoal dark:text-cream sm:text-lg">
                  {item.q}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest"
                >
                  <Plus size={16} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pr-12 text-sm leading-relaxed text-charcoal/60 dark:text-cream/60">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
