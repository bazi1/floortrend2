"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function ContactSection() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="container-ft py-24">
      <div className="max-w-2xl">
        <p className="eyebrow">{t.contact.eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl text-charcoal dark:text-cream md:text-4xl">
          {t.contact.title}
        </h2>
        <p className="mt-4 text-charcoal/60 dark:text-cream/60">{t.contact.sub}</p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-5">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="card space-y-4 p-8 lg:col-span-3"
        >
          {submitted ? (
            <div className="py-10 text-center">
              <h3 className="font-display text-2xl text-charcoal dark:text-cream">
                {t.contact.formSubmit} ✓
              </h3>
              <p className="mt-2 text-sm text-charcoal/60 dark:text-cream/60">{t.contact.sub}</p>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder={t.contact.formName}
                  className="rounded-xl border border-charcoal/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-forest dark:border-white/15 dark:bg-white/5"
                />
                <input
                  required
                  type="tel"
                  placeholder={t.contact.formPhone}
                  className="rounded-xl border border-charcoal/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-forest dark:border-white/15 dark:bg-white/5"
                />
                <input
                  type="email"
                  placeholder={t.contact.formEmail}
                  className="rounded-xl border border-charcoal/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-forest dark:border-white/15 dark:bg-white/5"
                />
                <input
                  placeholder={t.contact.formCity}
                  className="rounded-xl border border-charcoal/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-forest dark:border-white/15 dark:bg-white/5"
                />
              </div>
              <textarea
                rows={4}
                placeholder={t.contact.formMessage}
                className="w-full rounded-xl border border-charcoal/15 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-forest dark:border-white/15 dark:bg-white/5"
              />
              <button type="submit" className="btn-primary w-full text-white sm:w-auto">
                {t.contact.formSubmit} <Send size={15} />
              </button>
            </>
          )}
        </motion.form>

        <div className="space-y-6 lg:col-span-2">
          <div className="card p-6">
            <p className="font-display text-cream text-charcoal dark:text-cream">
              {t.contact.officeTetovo}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-charcoal/65 dark:text-cream/65">
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-oak" /> Ilindenska bb, Tetovë
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-oak" /> +389 44 123 456
              </li>
            </ul>
          </div>
          <div className="card p-6">
            <p className="font-display text-cream text-charcoal dark:text-cream">
              {t.contact.officeGostivar}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-charcoal/65 dark:text-cream/65">
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-oak" /> Bul. M. A. Çento, Gostivar
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-oak" /> +389 42 654 321
              </li>
            </ul>
          </div>
          <div className="card flex items-center justify-between p-6">
            <div className="flex items-center gap-2 text-sm text-charcoal/65 dark:text-cream/65">
              <Mail size={14} className="text-oak" /> info@floortrend.mk
            </div>
            <a
              href="https://wa.me/38970123456"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-forest"
            >
              <MessageCircle size={14} /> {t.misc.whatsapp}
            </a>
          </div>
          <div className="card h-48 overflow-hidden">
            <iframe
              title="Floor Trend – Tetovo & Gostivar"
              src="https://www.google.com/maps?q=Tetovo,North%20Macedonia&output=embed"
              className="h-full w-full grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
