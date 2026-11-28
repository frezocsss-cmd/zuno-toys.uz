import { useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Info, PackageSearch, Search, SearchX, X } from 'lucide-react';
import { CATEGORY_FILTERS, PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import Reveal from './Reveal';

export default function ProductCatalog({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  searchInputRef,
  onDetails,
  onOrder,
  favorites,
  onToggleFavorite,
}) {
  const reducedMotion = useReducedMotion();
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('uz');

  const filteredProducts = useMemo(
    () =>
      PRODUCTS.filter((product) => {
        const matchesCategory =
          activeCategory === 'all' || product.categoryId === activeCategory;
        const searchableText = [
          product.name,
          product.category,
          product.details,
          product.height || '',
        ]
          .join(' ')
          .toLocaleLowerCase('uz');
        return matchesCategory && searchableText.includes(normalizedQuery);
      }),
    [activeCategory, normalizedQuery],
  );

  const resetFilters = () => {
    onCategoryChange('all');
    onSearchChange('');
  };

  return (
    <section id="catalog" className="relative py-14 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 h-64 bg-blush-soft/50 blur-3xl" />

      <div className="section-shell relative">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Katalog</span>
            <h2 className="section-heading mt-5">Sizga yoqqan sovg‘ani toping</h2>
          </div>
          <p className="muted-text max-w-md sm:text-right">
            Asl mahsulotlar va namunaviy demo takliflar. Demo mahsulotlar mavjudlik yoki rasmiy
            narxni tasdiqlamaydi.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-6 flex flex-col gap-3">
          <div className="hide-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {CATEGORY_FILTERS.map((filter) => {
              const active = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onCategoryChange(filter.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] font-bold transition-all duration-300 sm:text-xs ${
                    active
                      ? 'border-cocoa bg-cocoa text-cream-soft shadow-soft'
                      : 'border-line bg-cream-soft text-cocoa-dark hover:border-cocoa/40 hover:bg-cream'
                  }`}
                  aria-pressed={active}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Mahsulot qidirish..."
                className="w-full rounded-full border border-line bg-cream-soft py-2.5 pl-11 pr-10 text-sm text-cocoa-dark shadow-sm transition-colors placeholder:text-cocoa-muted focus:border-cocoa"
                aria-label="Mahsulot qidirish"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-cocoa-muted hover:bg-cream-deep hover:text-cocoa-dark"
                  aria-label="Qidiruvni tozalash"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <p className="text-[11px] font-semibold text-cocoa-muted">
              <span className="text-cocoa-dark">{filteredProducts.length}</span> ta mahsulot
              ko‘rsatilmoqda
            </p>
          </div>
        </Reveal>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-cream-soft/70 px-3.5 py-2.5 text-[10px] leading-5 text-cocoa-muted sm:text-[11px]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cocoa" />
          <span>
            <strong className="text-cocoa-dark">Eslatma:</strong> DEMO belgisi bilan ko‘rsatilgan
            mahsulotlar faqat namuna uchun. Ularning narxlari va mavjudligi tasdiqlanmagan.
          </span>
        </div>

        <motion.div
          layout={!reducedMotion}
          className="mt-5 grid grid-cols-2 gap-2 sm:gap-2.5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onDetails={onDetails}
                onOrder={onOrder}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-cocoa/25 bg-cream-soft/70 px-6 py-14 text-center"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-blush-soft text-cocoa">
              <SearchX className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold text-cocoa-dark">
              Hech narsa topilmadi
            </h3>
            <p className="muted-text mt-2 max-w-sm text-sm">
              Boshqa kalit so‘z sinab ko‘ring yoki barcha kategoriyalarga qayting.
            </p>
            <button type="button" onClick={resetFilters} className="btn-secondary mt-5">
              <PackageSearch className="h-4 w-4" /> Filtrlarni tiklash
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
