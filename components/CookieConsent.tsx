"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function CookieConsent() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = window.localStorage.getItem("ft-cookie-consent");
    if (!consent) setVisible(true);
  }, []);

  const decide = (value: "accepted" | "declined") => {
    window.localStorage.setItem("ft-cookie-consent", value);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-[90] border-t border-charcoal/10 bg-cream/95 backdrop-blur-md dark:border-white/10 dark:bg-cream-dark/95"
        >
          <div className="container-ft flex flex-col items-center justify-between gap-4 py-5 md:flex-row">
            <p className="text-sm text-charcoal/80 dark:text-cream/80">{t.cookie.text}</p>
            <div className="flex shrink-0 gap-3">
              <button
                onClick={() => decide("declined")}
                className="rounded-full border border-charcoal/20 px-5 py-2 text-sm text-charcoal/70 transition-colors hover:border-charcoal dark:border-white/20 dark:text-cream/70"
              >
                {t.cookie.decline}
              </button>
              <button
                onClick={() => decide("accepted")}
                className="rounded-full bg-forest px-5 py-2 text-sm text-cream transition-colors hover:bg-forest-dark"
              >
                {t.cookie.accept}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
