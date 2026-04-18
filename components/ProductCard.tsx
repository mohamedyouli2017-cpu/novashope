"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { t, language } = useLanguage();
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const name = product.translations[language].name;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative bg-white rounded-2xl overflow-hidden border border-[#e5e7eb] hover:shadow-xl hover:border-[#0066ff]/20 transition-all duration-300"
    >
      <Link href={`/product/${product.slug}`}>
        {/* Image */}
        <div className="relative aspect-square bg-[#f8f7f4] overflow-hidden">
          <Image
            src={hovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={name}
            fill
            className="object-cover transition-all duration-500"
            unoptimized
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.isNew && (
              <span className="bg-[#1d1d1f] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                {t.shop.new}
              </span>
            )}
            {product.isSale && (
              <span className="bg-[#ef4444] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                {t.shop.sale}
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-[#6b7280] uppercase tracking-wider mb-1 capitalize">{product.category}</p>
          <h3 className="font-semibold text-[#1d1d1f] text-sm leading-tight mb-2 line-clamp-2">{name}</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#1d1d1f]">{product.price} MAD</span>
              {product.originalPrice && (
                <span className="text-sm text-[#6b7280] line-through">{product.originalPrice} MAD</span>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Add to Cart */}
      <div className="px-4 pb-4">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
            added
              ? "bg-[#10b981] text-white"
              : "bg-[#1d1d1f] text-white hover:bg-[#0066ff]"
          }`}
        >
          {added ? t.shop.addedToCart : t.shop.addToCart}
        </motion.button>
      </div>
    </motion.div>
  );
}
