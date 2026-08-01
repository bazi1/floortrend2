"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Project } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import WoodPlaceholder from "./WoodPlaceholder";

export default function Lightbox({
  projects,
  activeIndex,
  onClose,
  onNavigate,
}: {
  projects: Project[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const { lang, t } = useLanguage();
  const project = activeIndex !== null ? projects[activeIndex] : null;

  return (
    <AnimatePresence>
      {project && activeIndex !== null && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/90"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl"
          >
            <WoodPlaceholder tone={project.tone} label={project.title[lang]} className="h-[60vh] w-full" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-gold">
                {t.gallery.categories[project.category]} · {project.location}
              </p>
              <h3 className="mt-1 font-display text-xl text-cream">{project.title[lang]}</h3>
            </div>
          </motion.div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-6 top-6 text-cream/80 transition-colors hover:text-cream"
          >
            <X size={28} />
          </button>
          <button
            onClick={() => onNavigate((activeIndex - 1 + projects.length) % projects.length)}
            aria-label="Previous"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-cream/10 p-2 text-cream transition-colors hover:bg-cream/20 sm:left-8"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => onNavigate((activeIndex + 1) % projects.length)}
            aria-label="Next"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-cream/10 p-2 text-cream transition-colors hover:bg-cream/20 sm:right-8"
          >
            <ChevronRight size={22} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
