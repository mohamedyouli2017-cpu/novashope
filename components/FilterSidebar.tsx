"use client";

import { useLanguage } from "@/context/LanguageContext";

export type SortOption = "newest" | "priceLow" | "priceHigh" | "popular";
export type CategoryFilter = "all" | "bags" | "watches" | "sunglasses" | "accessories";

interface FilterSidebarProps {
  selectedCategory: CategoryFilter;
  onCategoryChange: (c: CategoryFilter) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  showNew: boolean;
  onShowNewChange: (v: boolean) => void;
  showSale: boolean;
  onShowSaleChange: (v: boolean) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  onClear: () => void;
}

const categories: CategoryFilter[] = ["all", "bags", "watches", "sunglasses", "accessories"];

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  showNew,
  onShowNewChange,
  showSale,
  onShowSaleChange,
  sortBy,
  onSortChange,
  onClear,
}: FilterSidebarProps) {
  const { t } = useLanguage();

  return (
    <aside className="w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-[#1d1d1f]">{t.shop.filters}</h2>
        <button onClick={onClear} className="text-xs text-[#0066ff] hover:underline">
          {t.shop.clearFilters}
        </button>
      </div>

      {/* Sort */}
      <div>
        <p className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider mb-2">{t.shop.sortBy}</p>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="w-full border border-[#e5e7eb] rounded-lg px-3 py-2 text-sm text-[#1d1d1f] bg-white outline-none focus:border-[#0066ff]"
        >
          <option value="newest">{t.shop.sortOptions.newest}</option>
          <option value="priceLow">{t.shop.sortOptions.priceLow}</option>
          <option value="priceHigh">{t.shop.sortOptions.priceHigh}</option>
          <option value="popular">{t.shop.sortOptions.popular}</option>
        </select>
      </div>

      {/* Category */}
      <div>
        <p className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider mb-2">
          {t.shop.categories.all}
        </p>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedCategory === cat
                  ? "bg-[#0066ff] text-white font-semibold"
                  : "text-[#1d1d1f] hover:bg-[#f8f7f4]"
              }`}
            >
              {t.shop.categories[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider mb-2">{t.shop.priceRange}</p>
        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={2000}
            step={50}
            value={priceRange[1]}
            onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
            className="w-full accent-[#0066ff]"
          />
          <div className="flex justify-between text-xs text-[#6b7280]">
            <span>0 MAD</span>
            <span>{priceRange[1]} MAD</span>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div>
        <p className="text-xs font-semibold text-[#6b7280] uppercase tracking-wider mb-2">Tags</p>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={showNew}
              onChange={(e) => onShowNewChange(e.target.checked)}
              className="accent-[#0066ff] w-4 h-4"
            />
            <span className="bg-[#1d1d1f] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              {t.shop.new}
            </span>
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={showSale}
              onChange={(e) => onShowSaleChange(e.target.checked)}
              className="accent-[#0066ff] w-4 h-4"
            />
            <span className="bg-[#ef4444] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              {t.shop.sale}
            </span>
          </label>
        </div>
      </div>
    </aside>
  );
}
