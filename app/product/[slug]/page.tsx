"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { use } from "react";
import { products } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import ProductCard from "@/components/ProductCard";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const { addItem } = useCart();
  const { t, language } = useLanguage();

  const [mainImage, setMainImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const trans = product.translations[language];
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    const msg = encodeURIComponent(
      `🛍️ I want to buy:\n━━━━━━━━━━━━━━━\nProduct: ${trans.name}\nQuantity: ${quantity}\nPrice: ${product.price * quantity} MAD\n━━━━━━━━━━━━━━━\nPlease confirm availability.`
    );
    window.open(`https://wa.me/212669586001?text=${msg}`, "_blank");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#6b7280] mb-8">
        <Link href="/" className="hover:text-[#0066ff]">{t.nav.home}</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-[#0066ff]">{t.nav.shop}</Link>
        <span>/</span>
        <span className="text-[#1d1d1f] font-medium">{trans.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <motion.div
            key={mainImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative aspect-square rounded-2xl overflow-hidden bg-[#f8f7f4] mb-3"
          >
            <Image
              src={product.images[mainImage]}
              alt={trans.name}
              fill
              className="object-cover"
              priority
              unoptimized
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-[#1d1d1f] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                {t.shop.new}
              </span>
            )}
            {product.isSale && (
              <span className="absolute top-4 left-4 bg-[#ef4444] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                {t.shop.sale}
              </span>
            )}
          </motion.div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                    mainImage === i ? "border-[#0066ff]" : "border-[#e5e7eb]"
                  }`}
                >
                  <Image src={img} alt={`${trans.name} ${i + 1}`} fill className="object-cover" unoptimized />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-[#0066ff] text-sm font-semibold uppercase tracking-widest mb-2 capitalize">
            {t.product.category}: {product.category}
          </p>
          <h1 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl text-[#1d1d1f] mb-4">{trans.name}</h1>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-[#1d1d1f]">{product.price} MAD</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-[#6b7280] line-through">{product.originalPrice} MAD</span>
                <span className="bg-[#ef4444] text-white text-xs font-bold px-2 py-1 rounded-full">
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-bold text-[#1d1d1f] mb-2">{t.product.description}</h3>
            <p className="text-[#6b7280] leading-relaxed">{trans.description}</p>
          </div>

          {/* Details */}
          <div className="mb-6 bg-[#f8f7f4] rounded-xl p-4">
            <h3 className="font-bold text-[#1d1d1f] mb-2">{t.product.details}</h3>
            <p className="text-sm text-[#6b7280] leading-relaxed">{trans.details}</p>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <p className="font-bold text-[#1d1d1f] mb-2">{t.product.quantity}</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg border border-[#e5e7eb] flex items-center justify-center text-lg font-bold hover:border-[#0066ff] transition-colors"
              >
                −
              </button>
              <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg border border-[#e5e7eb] flex items-center justify-center text-lg font-bold hover:border-[#0066ff] transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleAddToCart}
              className={`flex-1 py-4 rounded-xl font-semibold text-base transition-all ${
                added ? "bg-[#10b981] text-white" : "bg-[#1d1d1f] text-white hover:bg-[#0066ff]"
              }`}
            >
              {added ? "✓ " + t.shop.addedToCart : t.product.addToCart}
            </motion.button>
            <button
              onClick={handleBuyNow}
              className="flex-1 py-4 rounded-xl font-semibold text-base border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {t.product.buyNow}
            </button>
          </div>

          {/* SKU */}
          <p className="text-xs text-[#6b7280] mt-4">{t.product.sku}: NOVA-{product.id.toUpperCase()}</p>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-['Syne'] font-extrabold text-2xl sm:text-3xl text-[#1d1d1f] mb-8">{t.product.related}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
