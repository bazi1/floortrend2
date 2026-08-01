"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useQuoteModal } from "@/lib/QuoteModalContext";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

const links = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "products", href: "/products" },
  { key: "installation", href: "/installation" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
] as const;

export default function Navbar() {
  const { t } = useLanguage();
  const { open } = useQuoteModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 shadow-soft backdrop-blur-md dark:bg-cream-dark/90"
          : "bg-transparent"
      }`}
    >
      <nav className="container-ft flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest font-display text-cream">
            FT
          </span>
          <span className="font-display text-lg tracking-tight text-charcoal dark:text-cream">
            Floor Trend
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              className="group relative font-body text-sm text-charcoal/80 transition-colors hover:text-charcoal dark:text-cream/80 dark:hover:text-cream"
            >
              {t.nav[l.key]}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <ThemeToggle />
          <LanguageSwitcher />
          <button onClick={() => open()} className="btn-primary text-white">
            {t.nav.cta}
          </button>
        </div>

        <button
          className="lg:hidden text-charcoal dark:text-cream"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-cream shadow-soft lg:hidden dark:bg-cream-dark"
          >
            <div className="container-ft flex flex-col gap-5 py-6">
              {links.map((l) => (
                <Link
                  key={l.key}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-body text-cream text-charcoal dark:text-cream"
                >
                  {t.nav[l.key]}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-2">
                <LanguageSwitcher />
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    open();
                  }}
                  className="btn-primary text-white"
                >
                  {t.nav.cta}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
