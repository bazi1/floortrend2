"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useQuoteModal } from "@/lib/QuoteModalContext";
import AnimatedStats from "./AnimatedStats";
import PlankDivider from "./PlankDivider";

const PLANK_TONES = [
  "from-oak-light to-oak",
  "from-oak to-oak-dark",
  "from-beige-dark to-oak-light",
  "from-oak-dark to-charcoal",
  "from-oak to-beige-dark",
];

export default function Hero() {
  const { t } = useLanguage();
  const { open } = useQuoteModal();

  return (
    <section className="relative overflow-hidden pt-20">
      <div className="relative h-[88vh] min-h-[620px] w-full">
        {/* Signature plank-reveal: the hero image is built from individually
            animated board strips, echoing how a laminate floor is laid row by row. */}
        <div className="absolute inset-0 flex flex-col">
          {PLANK_TONES.map((tone, i) => (
            <motion.div
              key={i}
              initial={{ x: "-8%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex-1 bg-gradient-to-r ${tone}`}
            >
              <div
                className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(0,0,0,0.6) 0px, rgba(0,0,0,0.6) 1px, transparent 1px, transparent 6px, rgba(255,255,255,0.35) 6px, rgba(255,255,255,0.35) 7px, transparent 7px, transparent 18px)",
                }}
              />
            </motion.div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/10" />

        <div className="container-ft relative flex h-full flex-col justify-end pb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="font-mono text-xs uppercase tracking-[0.25em] text-gold"
          >
            {t.hero.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-4 max-w-3xl font-display text-4xl leading-[1.08] text-cream sm:text-5xl md:text-6xl"
          >
            {t.hero.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.7 }}
            className="mt-5 max-w-xl text-cream/90 leading-relaxed sm:text-lg"
          >
            {t.hero.sub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <button onClick={() => open()} className="btn-primary text-white">
              {t.hero.ctaPrimary} <ArrowRight size={16} />
            </button>
            <a href="/products" className="btn-secondary !border-cream/40 !text-cream hover:!bg-cream hover:!text-ink">
              <Play size={16} /> {t.hero.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </div>

      <PlankDivider tone="text-cream dark:text-cream-dark" />

      <div className="container-ft py-14">
        <AnimatedStats />
      </div>
    </section>
  );
}
