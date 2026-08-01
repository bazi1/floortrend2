"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const { t } = useLanguage();
  const featured = products.slice(0, 4);

  return (
    <section className="bg-beige-light/60 py-24 dark:bg-white/[0.02]">
      <div className="container-ft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">{t.products.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl text-charcoal dark:text-cream md:text-4xl">
              {t.products.title}
            </h2>
            <p className="mt-4 text-charcoal/60 dark:text-cream/60">{t.products.sub}</p>
          </div>
          <Link
            href="/products"
            className="group hidden items-center gap-2 font-body text-sm font-medium text-forest sm:flex"
          >
            {t.products.viewAll}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        <Link
          href="/products"
          className="mt-10 flex items-center justify-center gap-2 font-body text-sm font-medium text-forest sm:hidden"
        >
          {t.products.viewAll} <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
