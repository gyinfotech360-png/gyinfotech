import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { CatalogCategory } from '../types/catalog';
import { ProductImage } from './ProductImage';

interface CategoryViewProps {
  category: CatalogCategory;
  allCategories: CatalogCategory[];
  onBackToCategories: () => void;
  onSelectCategory: (category: CatalogCategory) => void;
}

/**
 * Dedicated view-only Category Page displaying:
 * - "Back to Categories" navigation button
 * - Search box to filter items within the active category
 * - Clean responsive grid of items (image, name, short description; no cart/buy buttons)
 */
export function CategoryView({
  category,
  allCategories,
  onBackToCategories,
  onSelectCategory,
}: CategoryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Reset search query whenever the user switches to a different category
  useEffect(() => {
    setSearchQuery('');
  }, [category.category]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return category.items;
    return category.items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [category, searchQuery]);

  return (
    <section className="min-h-[75vh] bg-slate-50 py-8 sm:py-12 animate-fade-in">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToCategories}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F4B] shadow-2xs transition-colors duration-150 hover:bg-[#0B1F4B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] min-h-[44px] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Categories
          </button>

          <p className="text-sm text-slate-600 tabular-nums">
            Showing {filteredItems.length} of {category.items.length}{' '}
            {category.items.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {/* Category Title + Search Box */}
        <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#1E40AF]">
              MSM Store Catalog
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl text-balance">
              {category.category}
            </h1>
          </div>

          <div className="relative w-full md:max-w-xs">
            <label htmlFor="category-item-search" className="sr-only">
              Search items in {category.category}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="category-item-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search in ${category.category}...`}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 min-h-[44px]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Category Switcher */}
        <div
          aria-label="Switch category"
          className="mt-5 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {allCategories.map((cat) => {
            const isActive = cat.category === category.category;
            return (
              <button
                key={cat.category}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors min-h-[40px] ${
                  isActive
                    ? 'bg-[#0B1F4B] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#1E40AF]/40 hover:text-[#0B1F4B]'
                }`}
              >
                {cat.category}
              </button>
            );
          })}
        </div>

        {/* Items Grid (View-Only: Image, Name, Short Description) */}
        {filteredItems.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <article
                key={item.name}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <ProductImage
                  src={item.image}
                  alt={item.name}
                  label={item.name}
                  aspectClass={
                    category.category === 'Stationery' ||
                    category.category === 'Gas Stove Spares'
                      ? 'aspect-square'
                      : 'aspect-[4/3]'
                  }
                  zoomCrop={
                    category.category === 'Stationery'
                      ? 1.35
                      : category.category === 'Gas Stove Spares'
                        ? 1.3
                        : false
                  }
                />
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h2 className="font-display text-base font-semibold text-[#0B1F4B]">
                    {item.name}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold text-[#0B1F4B]">
              No matching items found
            </p>
            <p className="mt-1.5 text-sm text-slate-600">
              No products in {category.category} matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#F5B301] px-5 py-2.5 text-sm font-semibold text-[#0B1F4B] hover:bg-[#e0a400] min-h-[44px]"
            >
              Show all items
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
