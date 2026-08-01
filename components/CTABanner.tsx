"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useQuoteModal } from "@/lib/QuoteModalContext";

export default function CTABanner() {
  const { t } = useLanguage();
  const { open } = useQuoteModal();

  return (
    <section className="container-ft py-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest to-forest-dark px-8 py-16 text-center sm:px-16"
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 22px)",
          }}
        />
        <div className="relative">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{t.ctaBanner.title}</h2>
          <p className="mx-auto mt-3 max-w-md text-cream/80">{t.ctaBanner.sub}</p>
          <button
            onClick={() => open()}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-ink transition-transform hover:scale-105"
          >
            {t.ctaBanner.cta} <ArrowRight size={16} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
