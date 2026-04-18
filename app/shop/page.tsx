"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import FilterSidebar, { SortOption, CategoryFilter } from "@/components/FilterSidebar";

function ShopInner() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [category, setCategory] = useState<CategoryFilter>(
    (searchParams.get("category") as CategoryFilter) || "all"
  );
  const [sort, setSort] = useState<SortOption>(
    (searchParams.get("sort") as SortOption) || "newest"
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [showNew, setShowNew] = useState(false);
  const [showSale, setShowSale] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    const cat = searchParams.get("category") as CategoryFilter;
    if (cat) setCategory(cat);
  }, [searchParams]);

  const updateUrl = (cat: CategoryFilter, s: SortOption) => {
    const params = new URLSearchParams();
    if (cat !== "all") params.set("category", cat);
    if (s !== "newest") params.set("sort", s);
    router.replace(`/shop?${params.toString()}`, { scroll: false });
  };

  const handleCategoryChange = (c: CategoryFilter) => {
    setCategory(c);
    updateUrl(c, sort);
  };

  const handleSortChange = (s: SortOption) => {
    setSort(s);
    updateUrl(category, s);
  };

  const handleClear = () => {
    setCategory("all");
    setSort("newest");
    setPriceRange([0, 2000]);
    setShowNew(false);
    setShowSale(false);
    router.replace("/shop", { scroll: false });
  };

  const filtered = useMemo(() => {
    let result = [...products];
    if (category !== "all") result = result.filter((p) => p.category === category);
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (showNew) result = result.filter((p) => p.isNew);
    if (showSale) result = result.filter((p) => p.isSale);

    switch (sort) {
      case "priceLow": result.sort((a, b) => a.price - b.price); break;
      case "priceHigh": result.sort((a, b) => b.price - a.price); break;
      case "popular": result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0)); break;
      default: break;
    }
    return result;
  }, [category, sort, priceRange, showNew, showSale]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl text-[#1d1d1f]">{t.shop.title}</h1>
        <p className="text-[#6b7280] mt-1">{t.shop.subtitle}</p>
      </div>

      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setFilterOpen(!filterOpen)}
          className="flex items-center gap-2 border border-[#e5e7eb] px-4 py-2.5 rounded-xl text-sm font-medium text-[#1d1d1f] hover:border-[#0066ff]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
          </svg>
          {t.shop.filters}
        </button>
      </div>

      {/* Mobile Filters */}
      <AnimatePresence>
        {filterOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden mb-6 border border-[#e5e7eb] rounded-2xl p-4"
          >
            <FilterSidebar
              selectedCategory={category}
              onCategoryChange={handleCategoryChange}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              showNew={showNew}
              onShowNewChange={setShowNew}
              showSale={showSale}
              onShowSaleChange={setShowSale}
              sortBy={sort}
              onSortChange={handleSortChange}
              onClear={handleClear}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 border border-[#e5e7eb] rounded-2xl p-6">
            <FilterSidebar
              selectedCategory={category}
              onCategoryChange={handleCategoryChange}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              showNew={showNew}
              onShowNewChange={setShowNew}
              showSale={showSale}
              onShowSaleChange={setShowSale}
              sortBy={sort}
              onSortChange={handleSortChange}
              onClear={handleClear}
            />
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          <p className="text-sm text-[#6b7280] mb-6">
            {t.shop.showing} <span className="font-semibold text-[#1d1d1f]">{filtered.length}</span> {t.shop.products}
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-[#6b7280]">
              <div className="text-5xl mb-4">🔍</div>
              <p className="font-medium">{t.shop.noResults}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="wait">
                {filtered.map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-center text-[#6b7280]">Loading...</div>}>
      <ShopInner />
    </Suspense>
  );
}
