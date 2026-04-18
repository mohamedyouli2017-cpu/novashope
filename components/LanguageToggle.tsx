"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/lib/translations";

const langs: Language[] = ["en", "fr", "ar"];

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 text-xs font-medium">
      {langs.map((lang, i) => (
        <span key={lang} className="flex items-center">
          <button
            onClick={() => setLanguage(lang)}
            className={`uppercase tracking-wider px-1 py-0.5 rounded transition-colors ${
              language === lang
                ? "text-[#0066ff] font-bold"
                : "text-[#6b7280] hover:text-[#1d1d1f]"
            }`}
          >
            {lang}
          </button>
          {i < langs.length - 1 && <span className="text-[#e5e7eb]">|</span>}
        </span>
      ))}
    </div>
  );
}
