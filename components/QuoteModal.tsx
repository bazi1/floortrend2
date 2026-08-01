"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useQuoteModal } from "@/lib/QuoteModalContext";

export default function QuoteModal() {
  const { isOpen, close, presetProduct } = useQuoteModal();
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    close();
    setTimeout(() => setSubmitted(false), 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-modal-title"
            className="relative w-full max-w-md rounded-3xl border border-white/10 bg-cream p-8 shadow-lift dark:bg-charcoal"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-5 top-5 text-charcoal/50 transition-colors hover:text-charcoal dark:text-cream/50 dark:hover:text-cream"
            >
              <X size={20} />
            </button>

            {!submitted ? (
              <>
                <p className="eyebrow mb-2">{t.quoteModal.title}</p>
                <h3
                  id="quote-modal-title"
                  className="font-display text-2xl text-charcoal dark:text-cream"
                >
                  {presetProduct ? presetProduct : t.quoteModal.sub}
                </h3>
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <input
                    required
                    placeholder={t.contact.formName}
                    className="w-full rounded-xl border border-charcoal/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-forest dark:border-white/15 dark:bg-white/5"
                  />
                  <input
                    required
                    type="tel"
                    placeholder={t.contact.formPhone}
                    className="w-full rounded-xl border border-charcoal/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-forest dark:border-white/15 dark:bg-white/5"
                  />
                  <input
                    placeholder={t.contact.formCity}
                    className="w-full rounded-xl border border-charcoal/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-forest dark:border-white/15 dark:bg-white/5"
                  />
                  <button type="submit" className="btn-primary w-full">
                    {t.contact.formSubmit}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-6 text-center">
                <h3 className="font-display text-2xl text-charcoal dark:text-cream">
                  {t.contact.formSubmit} ✓
                </h3>
                <p className="mt-2 text-sm text-charcoal/60 dark:text-cream/60">
                  {t.contact.sub}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
