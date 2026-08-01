"use client";

import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function WhatsAppButton() {
  const { t } = useLanguage();
  return (
    <a
      href="https://wa.me/38970123456"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.misc.whatsapp}
      className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-110"
    >
      <MessageCircle size={26} fill="white" className="text-[#25D366]" />
    </a>
  );
}
