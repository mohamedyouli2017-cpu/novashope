"use client";

import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export default function PromoBar() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#1d1d1f] text-white text-xs py-2 overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="mx-12 tracking-widest uppercase font-medium">
            {t.promo}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
