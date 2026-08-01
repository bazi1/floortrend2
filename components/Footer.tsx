"use client";

import Link from "next/link";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import PlankDivider from "./PlankDivider";

const links = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "products", href: "/products" },
  { key: "installation", href: "/installation" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
] as const;

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-charcoal text-cream/80">
      <PlankDivider tone="text-cream" flip />
      <div className="container-ft grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold font-display text-ink">
              FT
            </span>
            <span className="font-display text-lg text-cream">Floor Trend</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            {t.footer.tagline}
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 transition-colors hover:border-gold hover:text-gold"
            >
              <Facebook size={16} />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4 text-gold">{t.footer.quickLinks}</p>
          <ul className="space-y-3 text-sm">
            {links.map((l) => (
              <li key={l.key}>
                <Link href={l.href} className="transition-colors hover:text-cream">
                  {t.nav[l.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-gold">{t.footer.contactTitle}</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-gold" /> +389 44 123 456
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-gold" /> info@floortrend.mk
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} className="text-gold" /> Tetovë, Maqedoni e Veriut
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-gold">{t.footer.areasTitle}</p>
          <ul className="space-y-3 text-sm text-cream/70">
            <li>Tetovë</li>
            <li>Gostivar</li>
            <li>Shkup</li>
            <li>Kërçovë · Strugë · Dibër</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-ft flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Floor Trend. {t.footer.rights}</p>
          <p className="font-mono">Tetovo · Gostivar · North Macedonia</p>
        </div>
      </div>
    </footer>
  );
}
