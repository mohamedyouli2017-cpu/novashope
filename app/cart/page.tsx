"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, subtotal } = useCart();
  const { t, language } = useLanguage();

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const delivery = subtotal - discount > 300 ? 0 : 30;
  const total = subtotal - discount + delivery;

  const handlePromo = () => {
    if (promoCode.trim().toUpperCase() === "NOVA10") {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoError(true);
      setPromoApplied(false);
    }
  };

  const handleCheckout = () => {
    const itemsList = items
      .map((i) => `• ${i.quantity}x ${i.product.translations[language].name} — ${i.product.price * i.quantity} MAD`)
      .join("\n");

    const msg = encodeURIComponent(
      `🛍️ New Order — NOVA Store\n━━━━━━━━━━━━━━━━━━\n📋 Items:\n${itemsList}\n━━━━━━━━━━━━━━━━━━\n${promoApplied ? `🏷️ Promo: NOVA10 (-${discount} MAD)\n` : ""}🚚 Delivery: ${delivery === 0 ? "Free" : `${delivery} MAD`}\n💰 Total: ${total} MAD\n━━━━━━━━━━━━━━━━━━\n👤 Name: ${name}\n📱 Phone: ${phone}\n📍 Address: ${address}, ${city}${note ? `\n📝 Note: ${note}` : ""}`
    );
    window.open(`https://wa.me/212669586001?text=${msg}`, "_blank");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="font-['Syne'] font-extrabold text-3xl text-[#1d1d1f] mb-3">{t.cart.empty}</h1>
        <p className="text-[#6b7280] mb-8">{t.cart.emptySubtitle}</p>
        <Link
          href="/shop"
          className="inline-block bg-[#0066ff] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#0052cc] transition-colors"
        >
          {t.cart.continueShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl text-[#1d1d1f] mb-8">{t.cart.title}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const name = item.product.translations[language].name;
            return (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex gap-4 p-4 bg-white border border-[#e5e7eb] rounded-2xl"
              >
                <Link href={`/product/${item.product.slug}`} className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-[#f8f7f4]">
                  <Image src={item.product.images[0]} alt={name} fill className="object-cover" unoptimized />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.product.slug}`}>
                    <h3 className="font-semibold text-[#1d1d1f] hover:text-[#0066ff] transition-colors leading-tight mb-1">{name}</h3>
                  </Link>
                  <p className="text-[#6b7280] text-sm capitalize mb-3">{item.product.category}</p>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 border border-[#e5e7eb] rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-3 py-1.5 text-lg font-bold hover:bg-[#f8f7f4] transition-colors"
                      >
                        −
                      </button>
                      <span className="px-3 font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-3 py-1.5 text-lg font-bold hover:bg-[#f8f7f4] transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-bold text-[#1d1d1f]">{item.product.price * item.quantity} MAD</span>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.product.id)}
                  className="p-2 text-[#6b7280] hover:text-[#ef4444] transition-colors self-start"
                  aria-label="Remove"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </motion.div>
            );
          })}

          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-[#0066ff] hover:underline mt-2">
            ← {t.cart.continueShopping}
          </Link>
        </div>

        {/* Order Summary + Form */}
        <div className="space-y-4">
          {/* Summary */}
          <div className="bg-[#f8f7f4] rounded-2xl p-6 space-y-3">
            <h2 className="font-bold text-[#1d1d1f] text-lg mb-4">{t.cart.orderTotal}</h2>

            <div className="flex justify-between text-sm">
              <span className="text-[#6b7280]">{t.cart.subtotal}</span>
              <span className="font-medium">{subtotal} MAD</span>
            </div>
            {promoApplied && (
              <div className="flex justify-between text-sm text-[#10b981]">
                <span>{t.cart.discount} (10%)</span>
                <span>−{discount} MAD</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-[#6b7280]">{t.cart.delivery}</span>
              <span className={delivery === 0 ? "text-[#10b981] font-medium" : "font-medium"}>
                {delivery === 0 ? t.cart.deliveryFree : t.cart.deliveryAmount}
              </span>
            </div>
            <div className="border-t border-[#e5e7eb] pt-3 flex justify-between font-bold text-base">
              <span>{t.cart.orderTotal}</span>
              <span className="text-[#0066ff]">{total} MAD</span>
            </div>

            {/* Promo */}
            <div className="pt-2">
              <p className="text-sm font-medium text-[#1d1d1f] mb-2">{t.cart.promoCode}</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => { setPromoCode(e.target.value); setPromoError(false); }}
                  placeholder={t.cart.promoPlaceholder}
                  disabled={promoApplied}
                  className="flex-1 border border-[#e5e7eb] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0066ff] disabled:bg-gray-50 disabled:text-[#6b7280]"
                />
                <button
                  onClick={handlePromo}
                  disabled={promoApplied}
                  className="bg-[#1d1d1f] text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-[#0066ff] transition-colors disabled:opacity-50"
                >
                  {t.cart.promoApply}
                </button>
              </div>
              {promoApplied && <p className="text-xs text-[#10b981] mt-1">{t.cart.promoSuccess}</p>}
              {promoError && <p className="text-xs text-[#ef4444] mt-1">{t.cart.promoError}</p>}
            </div>
          </div>

          {/* Customer Form */}
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 space-y-3">
            <h2 className="font-bold text-[#1d1d1f] text-base mb-2">Your Info</h2>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.cart.name}
              className="w-full border border-[#e5e7eb] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0066ff]"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.cart.phone}
              className="w-full border border-[#e5e7eb] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0066ff]"
            />
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={t.cart.address}
              className="w-full border border-[#e5e7eb] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0066ff]"
            />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={t.cart.city}
              className="w-full border border-[#e5e7eb] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0066ff]"
            />
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.cart.orderNote}
              rows={2}
              className="w-full border border-[#e5e7eb] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0066ff] resize-none"
            />

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleCheckout}
              disabled={!name || !phone || !address || !city}
              className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold text-base hover:bg-[#128C7E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {t.cart.checkout}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
