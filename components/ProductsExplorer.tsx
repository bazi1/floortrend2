"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { products, ProductCategory } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import ProductCard from "./ProductCard";

const CATEGORIES: ProductCategory[] = [
  "classic",
  "premium",
  "waterResistant",
  "herringbone",
  "modern",
  "woodEffect",
];

export default function ProductsExplorer() {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState<ProductCategory | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = active === "all" || p.category === active;
      const matchesQuery =
        query.trim() === "" ||
        p.name[lang].toLowerCase().includes(query.toLowerCase()) ||
        p.color[lang].toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [active, query, lang]);

  return (
    <section className="container-ft pb-24 pt-40">
      <div className="max-w-2xl">
        <p className="eyebrow">{t.products.eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl text-charcoal dark:text-cream md:text-5xl">
          {t.products.title}
        </h1>
        <p className="mt-4 text-charcoal/60 dark:text-cream/60">{t.products.sub}</p>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActive("all")}
            className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wide transition-colors ${
              active === "all"
                ? "bg-forest text-cream"
                : "bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10 dark:bg-white/5 dark:text-cream/60"
            }`}
          >
            {t.products.filterAll}
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wide transition-colors ${
                active === c
                  ? "bg-forest text-cream"
                  : "bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10 dark:bg-white/5 dark:text-cream/60"
              }`}
            >
              {t.products.categories[c]}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/40 dark:text-cream/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.products.searchPlaceholder}
            className="w-full rounded-full border border-charcoal/15 bg-white/60 py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-forest dark:border-white/15 dark:bg-white/5"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-16 text-center text-sm text-charcoal/50 dark:text-cream/50"
        >
          —
        </motion.p>
      )}
    </section>
  );
}
