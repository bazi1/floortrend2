"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import PlankDivider from "@/components/PlankDivider";

export default function NotFound() {
  const { lang } = useLanguage();
  const copy =
    lang === "sq"
      ? {
          title: "Kjo faqe u zhduk si dërrasa e fundit",
          sub: "Faqja që kërkoni nuk ekziston ose është zhvendosur.",
          cta: "Kthehu në Ballina",
        }
      : {
          title: "This page went missing like the last board",
          sub: "The page you're looking for doesn't exist or has moved.",
          cta: "Back to Home",
        };

  return (
    <section className="container-ft flex min-h-[70vh] flex-col items-center justify-center pt-20 text-center">
      <p className="font-mono text-8xl text-oak/40">404</p>
      <h1 className="mt-4 font-display text-3xl text-charcoal dark:text-cream">{copy.title}</h1>
      <p className="mt-3 text-charcoal/60 dark:text-cream/60">{copy.sub}</p>
      <Link href="/" className="btn-primary mt-8 text-white">
        {copy.cta}
      </Link>
      <div className="mt-16 w-full max-w-xs text-oak/30">
        <PlankDivider />
      </div>
    </section>
  );
}
