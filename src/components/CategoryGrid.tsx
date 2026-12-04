import { ArrowRight } from 'lucide-react';
import { CatalogCategory } from '../types/catalog';
import { ProductImage } from './ProductImage';

interface CategoryGridProps {
  categories: CatalogCategory[];
  onSelectCategory: (category: CatalogCategory) => void;
}

/**
 * Displays all 13 store categories on the home page.
 * Clicking any category card opens that category's dedicated item view.
 */
export function CategoryGrid({ categories, onSelectCategory }: CategoryGridProps) {
  const totalItems = categories.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <section id="categories" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-6">
          <div>
            <p className="text-sm font-medium text-[#1E40AF]">Store Departments</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl text-balance">
              Browse by Category
            </h2>
          </div>
          <p className="text-sm text-slate-600 tabular-nums">
            {categories.length} Categories · {totalItems} Items
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <button
              key={cat.category}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E40AF]/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
            >
              <ProductImage
                src={cat.categoryImage}
                alt={`${cat.category} collection at MSM Store`}
                label={cat.category}
                aspectClass={
                  cat.category === 'Stationery' || cat.category === 'Gas Stove Spares'
                    ? 'aspect-square'
                    : 'aspect-[4/3]'
                }
                zoomCrop={
                  cat.category === 'Stationery'
                    ? 1.35
                    : cat.category === 'Gas Stove Spares'
                      ? 1.3
                      : false
                }
              />

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0B1F4B] group-hover:text-[#1E40AF] transition-colors">
                    {cat.category}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 tabular-nums">
                    {cat.items.length} {cat.items.length === 1 ? 'item' : 'items'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-medium text-[#1E40AF]">
                  <span>View items</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
