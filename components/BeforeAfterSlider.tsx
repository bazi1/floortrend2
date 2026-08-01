"use client";

import { useRef, useState } from "react";
import { GripVertical } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import WoodPlaceholder from "./WoodPlaceholder";

export default function BeforeAfterSlider() {
  const { t } = useLanguage();
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  };

  return (
    <section className="container-ft py-24">
      <div className="max-w-2xl">
        <p className="eyebrow">{t.gallery.beforeAfter}</p>
        <h2 className="mt-3 font-display text-3xl text-charcoal dark:text-cream md:text-4xl">
          {t.gallery.title}
        </h2>
      </div>

      <div
        ref={containerRef}
        className="relative mt-10 h-[420px] w-full select-none overflow-hidden rounded-3xl shadow-card"
        onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
      >
        <WoodPlaceholder tone="from-charcoal-light to-ink" label="Before" className="absolute inset-0 h-full w-full grayscale" />
        <div
          className="absolute inset-0 h-full overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <WoodPlaceholder tone="from-oak-light to-oak-dark" label="After" className="h-full w-[100vw] max-w-none" />
        </div>

        <div
          className="absolute inset-y-0 z-10 flex w-1 -translate-x-1/2 cursor-ew-resize items-center justify-center bg-cream"
          style={{ left: `${position}%` }}
          onMouseDown={() => (dragging.current = true)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-charcoal shadow-lift">
            <GripVertical size={16} />
          </span>
        </div>

        <span className="absolute left-4 top-4 rounded-full bg-ink/60 px-3 py-1 font-mono text-[10px] uppercase text-cream backdrop-blur-sm">
          Before
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-ink/60 px-3 py-1 font-mono text-[10px] uppercase text-cream backdrop-blur-sm">
          After
        </span>
      </div>
    </section>
  );
}
