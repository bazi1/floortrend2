"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Maximize2 } from "lucide-react";
import { projects, Project } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import WoodPlaceholder from "./WoodPlaceholder";
import Lightbox from "./Lightbox";

const CATEGORIES: Project["category"][] = ["living", "bedroom", "office", "commercial"];

export default function ProjectsGallery({
  limit,
  filterable = false,
}: {
  limit?: number;
  filterable?: boolean;
}) {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState<Project["category"] | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const list = active === "all" ? projects : projects.filter((p) => p.category === active);
    return limit ? list.slice(0, limit) : list;
  }, [active, limit]);

  return (
    <section className="container-ft py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.gallery.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl text-charcoal dark:text-cream md:text-4xl">
            {t.gallery.title}
          </h2>
          <p className="mt-4 text-charcoal/60 dark:text-cream/60">{t.gallery.sub}</p>
        </div>
        {!filterable && limit && (
          <Link href="/gallery" className="group hidden items-center gap-2 text-sm font-medium text-forest sm:flex">
            {t.products.viewAll} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>

      {filterable && (
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            onClick={() => setActive("all")}
            className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wide transition-colors ${
              active === "all" ? "bg-forest text-cream" : "bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10 dark:bg-white/5 dark:text-cream/60"
            }`}
          >
            {t.gallery.filterAll}
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wide transition-colors ${
                active === c ? "bg-forest text-cream" : "bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10 dark:bg-white/5 dark:text-cream/60"
              }`}
            >
              {t.gallery.categories[c]}
            </button>
          ))}
        </div>
      )}

      <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {filtered.map((project, i) => (
          <motion.button
            key={project.id}
            onClick={() => setLightboxIndex(i)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="group relative block w-full overflow-hidden rounded-2xl text-left"
          >
            <WoodPlaceholder
              tone={project.tone}
              label={project.title[lang]}
              className={`w-full transition-transform duration-500 group-hover:scale-105 ${
                i % 3 === 0 ? "h-80" : "h-64"
              }`}
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 via-ink/0 to-ink/0 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <p className="font-mono text-[10px] uppercase tracking-wide text-gold">
                {t.gallery.categories[project.category]}
              </p>
              <p className="mt-1 font-display text-cream text-cream">{project.title[lang]}</p>
            </div>
            <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink/50 text-cream opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
              <Maximize2 size={14} />
            </span>
          </motion.button>
        ))}
      </div>

      <Lightbox
        projects={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
