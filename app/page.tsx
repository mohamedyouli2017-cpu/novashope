"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const categoryImages = {
  bags: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
  watches: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  sunglasses: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
  accessories: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
};

export default function HomePage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew);

  const stats = [
    { icon: "📦", label: t.home.stats.products },
    { icon: "😊", label: t.home.stats.clients },
    { icon: "🚚", label: t.home.stats.delivery },
    { icon: "↩️", label: t.home.stats.returns },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#f8f7f4]">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600"
            alt="Hero"
            fill
            className="object-cover opacity-20"
            priority
            unoptimized
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-block bg-[#0066ff] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
              {t.home.hero.badge}
            </span>
            <h1 className="font-['Syne'] font-extrabold text-5xl sm:text-7xl text-[#1d1d1f] leading-tight mb-4">
              {t.home.hero.headline}
              <br />
              <span className="text-[#0066ff]">{t.home.hero.headlineAccent}</span>
            </h1>
            <p className="text-[#6b7280] text-lg mb-8 leading-relaxed max-w-lg">
              {t.home.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="bg-[#1d1d1f] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#0066ff] transition-colors"
              >
                {t.home.hero.cta1}
              </Link>
              <Link
                href="/shop"
                className="border-2 border-[#1d1d1f] text-[#1d1d1f] px-8 py-4 rounded-xl font-semibold hover:bg-[#1d1d1f] hover:text-white transition-colors"
              >
                {t.home.hero.cta2}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1d1d1f] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl mb-2">{s.icon}</div>
                <p className="font-semibold text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#0066ff] text-sm font-semibold uppercase tracking-widest mb-1">{t.home.featured.subtitle}</p>
            <h2 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl text-[#1d1d1f]">{t.home.featured.title}</h2>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-[#0066ff] hover:underline hidden sm:block">
            {t.home.featured.viewAll} →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
        <div className="mt-6 text-center sm:hidden">
          <Link href="/shop" className="text-sm font-semibold text-[#0066ff] hover:underline">
            {t.home.featured.viewAll} →
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-[#0066ff] text-sm font-semibold uppercase tracking-widest mb-1">{t.home.categories.subtitle}</p>
            <h2 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl text-[#1d1d1f]">{t.home.categories.title}</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {(["bags", "watches", "sunglasses", "accessories"] as const).map((cat) => (
              <Link key={cat} href={`/shop?category=${cat}`}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.2 }}
                  className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
                >
                  <Image
                    src={categoryImages[cat]}
                    alt={t.home.categories[cat]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-['Syne'] font-bold text-lg">{t.home.categories[cat]}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#0066ff] text-sm font-semibold uppercase tracking-widest mb-1">{t.home.newArrivals.subtitle}</p>
              <h2 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl text-[#1d1d1f]">{t.home.newArrivals.title}</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="py-16 bg-[#1d1d1f] text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl mb-4">{t.home.newsletter.title}</h2>
          <p className="text-[#9ca3af] mb-8">{t.home.newsletter.subtitle}</p>
          {subscribed ? (
            <motion.p
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-[#10b981] font-semibold text-lg"
            >
              {t.home.newsletter.success}
            </motion.p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.home.newsletter.placeholder}
                required
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 outline-none focus:border-[#0066ff]"
              />
              <button
                type="submit"
                className="bg-[#0066ff] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#0052cc] transition-colors"
              >
                {t.home.newsletter.cta}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
