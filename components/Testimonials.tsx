"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Testimonials() {
  const { t, lang } = useLanguage();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);

  const current = testimonials[index];

  return (
    <section className="bg-charcoal py-24 text-cream">
      <div className="container-ft">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold">{t.testimonials.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">{t.testimonials.title}</h2>
        </div>

        <div className="relative mt-14 flex items-center gap-6">
          <button
            onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
            aria-label="Previous testimonial"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold sm:flex"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="relative min-h-[180px] flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl"
              >
                <Quote className="text-gold" size={28} />
                <p className="mt-4 font-display text-xl leading-relaxed sm:text-2xl">
                  {current.quote[lang]}
                </p>
                <p className="mt-5 font-mono text-xs uppercase tracking-wide text-cream/50">
                  {current.name} · {current.city}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
            aria-label="Next testimonial"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold sm:flex"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="mt-8 flex gap-2">
          {testimonials.map((tItem, i) => (
            <button
              key={tItem.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-8 bg-gold" : "w-3 bg-cream/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
