import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Tag } from 'lucide-react';

interface HeroProps {
  totalCategories: number;
  totalItems: number;
  onBrowseCategories: () => void;
}

/**
 * Hero section with dark blue gradient background, store showcase photography,
 * primary "Browse Categories" CTA, and the "Why Shop With Us" value strip.
 */
export function Hero({
  totalCategories,
  totalItems,
  onBrowseCategories,
}: HeroProps) {
  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#0B1F4B] via-[#122D6E] to-[#1E40AF] text-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Store Title, Tagline, and Primary Action */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium tracking-wide text-blue-200">
                Tamil Nadu Household &amp; General Store
              </p>

              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] leading-[1.1] text-balance">
                MSM Store
              </h1>

              <p className="mt-4 font-display text-xl font-semibold text-[#F5B301] sm:text-2xl text-balance">
                Everything Your Home Needs, Under One Roof
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-100/90">
                Explore our complete in-store collection across{' '}
                <span className="font-semibold text-white tabular-nums">{totalCategories}</span>{' '}
                everyday categories and{' '}
                <span className="font-semibold text-white tabular-nums">{totalItems}</span>{' '}
                essential product lines—from footwear and stainless steel vessels to
                kitchenware, toys, textiles, and pooja items.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBrowseCategories}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#F5B301] px-6 py-3.5 font-display text-base font-semibold text-[#0B1F4B] shadow-md transition-all duration-150 hover:bg-[#e0a400] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-h-[48px] whitespace-nowrap shrink-0"
                >
                  Browse Categories
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B301] min-h-[48px] whitespace-nowrap shrink-0"
                >
                  Visit Our Shop
                </a>
              </div>
            </div>

            {/* Right Column: Curated Retail Shelf Photography */}
            <div className="lg:col-span-5 flex">
              <div className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0B1F4B]/40 shadow-2xl aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px]">
                <img
                  src="/src/assets/images/hero_msm_store_1796175388425.jpg"
                  alt="MSM Store shelves featuring stainless steel tiffin carriers, brass lamps, flasks, and cookware"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-right scale-[1.24] origin-right"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F4B]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-xs sm:text-sm text-white">
                  <span className="font-medium">In-Store Product Showcase</span>
                  <span className="font-semibold text-[#F5B301] tabular-nums">
                    {totalCategories} Departments
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Shop With Us Strip */}
      <section
        aria-label="Why shop with MSM Store"
        className="border-b border-slate-200 bg-slate-50"
      >
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex items-start gap-4 rounded-xl bg-white p-5 border border-slate-200/80 shadow-2xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F5B301]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-[#0B1F4B]">
                  Wide Variety
                </h2>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {totalCategories} curated household departments stocking daily essentials for every room.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl bg-white p-5 border border-slate-200/80 shadow-2xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F5B301]">
                <Tag className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-[#0B1F4B]">
                  Affordable Prices
                </h2>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Honest family-friendly retail pricing across reliable national and local brands.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl bg-white p-5 border border-slate-200/80 shadow-2xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F5B301]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-[#0B1F4B]">
                  Trusted Local Store
                </h2>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Serving Tamil Nadu families with durable, quality-checked home goods.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#1E40AF]" aria-hidden="true" />
              View-Only Online Catalog
            </span>
            <span aria-hidden="true">·</span>
            <span>Walkaroo, VKC, Paragon &amp; Top Kitchen Brands</span>
            <span aria-hidden="true">·</span>
            <span>In-Store Shopping in Tamil Nadu</span>
          </div>
        </div>
      </section>
    </>
  );
}
