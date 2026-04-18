"use client";

import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { products } from "@/lib/products";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface SearchBarProps {
  onClose: () => void;
}

export default function SearchBar({ onClose }: SearchBarProps) {
  const { t, language } = useLanguage();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = query.trim().length > 1
    ? products.filter((p) =>
        p.translations[language].name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute top-full left-0 right-0 bg-white border-b border-[#e5e7eb] shadow-lg z-50 p-4"
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 border border-[#e5e7eb] rounded-xl px-4 py-3 bg-[#f8f7f4]">
            <svg className="w-5 h-5 text-[#6b7280] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.nav.search}
              className="flex-1 bg-transparent outline-none text-[#1d1d1f] placeholder:text-[#6b7280]"
            />
            <button onClick={onClose} className="text-[#6b7280] hover:text-[#1d1d1f]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {results.length > 0 && (
            <div className="mt-2 space-y-1">
              {results.map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f8f7f4] transition-colors"
                >
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                    <Image src={p.images[0]} alt={p.translations[language].name} fill className="object-cover" unoptimized />
                  </div>
                  <div>
                    <p className="font-medium text-[#1d1d1f] text-sm">{p.translations[language].name}</p>
                    <p className="text-[#0066ff] text-sm font-semibold">{p.price} MAD</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
