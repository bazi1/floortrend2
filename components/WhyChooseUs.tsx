"use client";

import { motion } from "framer-motion";
import { Ruler, ShieldCheck, Wallet, MapPinned } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const icons = [Ruler, ShieldCheck, Wallet, MapPinned];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="container-ft py-24">
      <div className="max-w-2xl">
        <p className="eyebrow">{t.why.eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl text-charcoal dark:text-cream md:text-4xl">
          {t.why.title}
        </h2>
        <p className="mt-4 text-charcoal/60 dark:text-cream/60">{t.why.sub}</p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.why.items.map((item, i) => {
          const Icon = icons[i];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="card group p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest transition-colors group-hover:bg-forest group-hover:text-cream">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-lg text-charcoal dark:text-cream">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/60 dark:text-cream/60">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
