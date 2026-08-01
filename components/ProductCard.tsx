"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useQuoteModal } from "@/lib/QuoteModalContext";
import WoodPlaceholder from "./WoodPlaceholder";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { t, lang } = useLanguage();
  const { open } = useQuoteModal();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="card group overflow-hidden"
    >
      <div className="relative h-52 overflow-hidden">
        <WoodPlaceholder
          tone={product.tone}
          label={product.name[lang]}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-cream backdrop-blur-sm">
          {product.wearClass}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg text-charcoal dark:text-cream">
          {product.name[lang]}
        </h3>
        <p className="mt-1.5 text-sm text-charcoal/55 dark:text-cream/55">
          {product.desc[lang]}
        </p>
        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-charcoal/10 pt-4 font-mono text-[11px] dark:border-white/10">
          <div>
            <dt className="text-charcoal/40 dark:text-cream/40">{t.products.thickness}</dt>
            <dd className="mt-0.5 text-charcoal dark:text-cream">{product.thickness}</dd>
          </div>
          <div>
            <dt className="text-charcoal/40 dark:text-cream/40">{t.products.wearClass}</dt>
            <dd className="mt-0.5 text-charcoal dark:text-cream">{product.wearClass}</dd>
          </div>
          <div>
            <dt className="text-charcoal/40 dark:text-cream/40">{t.products.color}</dt>
            <dd className="mt-0.5 text-charcoal dark:text-cream">{product.color[lang]}</dd>
          </div>
        </dl>
        <button
          onClick={() => open(product.name[lang])}
          className="mt-5 w-full rounded-full border border-forest px-5 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
        >
          {t.products.requestQuote}
        </button>
      </div>
    </motion.div>
  );
}
