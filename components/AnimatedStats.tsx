"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function AnimatedStats() {
  const { t } = useLanguage();
  const stats = [
    { value: 42000, suffix: "+", label: t.hero.statBoards },
    { value: 14, suffix: "", label: t.hero.statYears },
    { value: 860, suffix: "+", label: t.hero.statProjects },
    { value: 18, suffix: "", label: t.hero.statCities },
  ];

  return (
    <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
        >
          <dt className="font-display text-3xl text-charcoal dark:text-cream md:text-4xl">
            <Counter to={s.value} suffix={s.suffix} />
          </dt>
          <dd className="mt-1 text-xs uppercase tracking-wide text-charcoal/50 dark:text-cream/50">
            {s.label}
          </dd>
        </motion.div>
      ))}
    </dl>
  );
}
