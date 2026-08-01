"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const cities = [
  { name: "Tetovë", primary: true },
  { name: "Gostivar", primary: true },
  { name: "Shkup", primary: false },
  { name: "Kërçovë", primary: false },
  { name: "Strugë", primary: false },
  { name: "Dibër", primary: false },
  { name: "Ohër", primary: false },
  { name: "Kumanovë", primary: false },
];

export default function ServiceAreas() {
  const { t } = useLanguage();

  return (
    <section className="container-ft py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">{t.serviceAreas.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl text-charcoal dark:text-cream md:text-4xl">
            {t.serviceAreas.title}
          </h2>
          <p className="mt-4 max-w-lg text-charcoal/60 dark:text-cream/60">{t.serviceAreas.sub}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {cities.map((c) => (
              <span
                key={c.name}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm ${
                  c.primary
                    ? "bg-forest text-cream"
                    : "bg-charcoal/5 text-charcoal/70 dark:bg-white/5 dark:text-cream/70"
                }`}
              >
                <MapPin size={13} /> {c.name}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative aspect-square overflow-hidden rounded-3xl bg-beige shadow-card dark:bg-white/5"
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 35%, rgba(46,93,67,0.35), transparent 45%), radial-gradient(circle at 68% 60%, rgba(200,155,90,0.3), transparent 45%)",
            }}
          />
          <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full opacity-30">
            <path d="M40 60 L120 40 L200 70 L260 130 L230 200 L150 260 L70 220 L30 140 Z" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-charcoal dark:text-cream" />
          </svg>
          {[
            { top: "38%", left: "42%", label: "Tetovë" },
            { top: "55%", left: "30%", label: "Gostivar" },
            { top: "45%", left: "62%", label: "Shkup" },
          ].map((p) => (
            <span
              key={p.label}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ top: p.top, left: p.left }}
            >
              <span className="h-3 w-3 rounded-full border-2 border-cream bg-gold shadow-lift" />
              <span className="mt-1 rounded bg-ink/70 px-2 py-0.5 font-mono text-[10px] text-cream">
                {p.label}
              </span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
