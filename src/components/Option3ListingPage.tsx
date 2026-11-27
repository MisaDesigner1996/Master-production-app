import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  Check,
  Heart,
  LayoutGrid,
  List,
  Package,
  Plus,
  RotateCcw,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_PRODUCTS, type Product } from '../data/homepageData';
import { ProductCard } from './ProductCard';

export type ListingCategory =
  | 'all'
  | 'New Arrivals'
  | 'Keyboards'
  | 'Gaming Chairs & Tables'
  | 'Mouse';

export type ListingSort = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
export type AvailabilityFilter = 'all' | 'in-stock' | 'new' | 'out-of-stock';
export type PriceRangeFilter = 'all' | 'under-25' | '25-100' | 'over-100';

const LISTING_CATEGORIES: { id: ListingCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'New Arrivals', label: 'New Arrivals' },
  { id: 'Keyboards', label: 'Keyboards' },
  { id: 'Gaming Chairs & Tables', label: 'Gaming Chairs & Tables' },
  { id: 'Mouse', label: 'Mouse' },
];

const AVAILABILITY_OPTIONS: { id: AvailabilityFilter; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'in-stock', label: 'In Stock' },
  { id: 'new', label: 'New' },
  { id: 'out-of-stock', label: 'Out of Stock' },
];

const PRICE_RANGE_OPTIONS: { id: PriceRangeFilter; label: string }[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-25', label: 'Under BD 25' },
  { id: '25-100', label: 'BD 25 – BD 100' },
  { id: 'over-100', label: 'BD 100+' },
];

const BRAND_FILTERS = [
  'All',
  'Corsair',
  'Mastermind',
  'GIGABYTE',
  'PowerColor',
  'Eureka',
  'AOC',
] as const;

const SORT_OPTIONS: { id: ListingSort; label: string; shortLabel: string }[] = [
  { id: 'featured', label: 'Featured', shortLabel: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High', shortLabel: 'Price ↑' },
  { id: 'price-desc', label: 'Price: High to Low', shortLabel: 'Price ↓' },
  { id: 'name-asc', label: 'Name: A to Z', shortLabel: 'A–Z' },
];

interface Option3ListingPageProps {
  initialCategory?: ListingCategory;
  cartCount: number;
  favoriteIds: string[];
  onBackToHomepage: () => void;
  onOpenCart: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
  onShowToast: (msg: string) => void;
}

function getBadgeTextColor(badge: Product['badge']) {
  switch (badge) {
    case 'Sale':
    case 'New':
      return 'text-[#DC1E2D]';
    case 'In Stock':
      return 'text-[#0D0E12]';
    case 'Out of Stock':
      return 'text-[#6B7280]';
  }
}

function matchesProductBrand(product: Product, brand: string) {
  if (brand === 'All') return true;
  return product.name.toLowerCase().includes(brand.toLowerCase());
}

function matchesPriceRange(product: Product, range: PriceRangeFilter) {
  if (range === 'under-25') return product.numericPrice < 25;
  if (range === '25-100') return product.numericPrice >= 25 && product.numericPrice <= 100;
  if (range === 'over-100') return product.numericPrice > 100;
  return true;
}

function matchesAvailability(product: Product, availability: AvailabilityFilter) {
  if (availability === 'in-stock') return product.inStock;
  if (availability === 'new') return product.badge === 'New';
  if (availability === 'out-of-stock') return !product.inStock;
  return true;
}

export function Option3ListingPage({
  initialCategory = 'all',
  cartCount,
  favoriteIds,
  onBackToHomepage,
  onOpenCart,
  onToggleFavorite,
  onAddToCart,
  onOpenProduct,
  onShowToast,
}: Option3ListingPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ListingCategory>(initialCategory);
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(260);
  const [sortBy, setSortBy] = useState<ListingSort>('featured');

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = ALL_PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.section !== selectedCategory) {
        return false;
      }
      if (!matchesAvailability(product, availability)) {
        return false;
      }
      if (!matchesPriceRange(product, priceRange)) {
        return false;
      }
      if (product.numericPrice > maxPrice) {
        return false;
      }
      if (!matchesProductBrand(product, selectedBrand)) {
        return false;
      }
      if (
        q &&
        !product.name.toLowerCase().includes(q) &&
        !product.section.toLowerCase().includes(q) &&
        !product.badge.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.numericPrice - b.numericPrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.numericPrice - a.numericPrice);
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [selectedCategory, availability, priceRange, maxPrice, selectedBrand, searchQuery, sortBy]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'all') count += 1;
    if (availability !== 'all') count += 1;
    if (priceRange !== 'all') count += 1;
    if (maxPrice < 260) count += 1;
    if (selectedBrand !== 'All') count += 1;
    if (sortBy !== 'featured') count += 1;
    return count;
  }, [selectedCategory, availability, priceRange, maxPrice, selectedBrand, sortBy]);

  const activeCategoryLabel =
    selectedCategory === 'all' ? 'Catalog' : selectedCategory;

  const currentSort = SORT_OPTIONS.find((s) => s.id === sortBy) ?? SORT_OPTIONS[0];

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setAvailability('all');
    setPriceRange('all');
    setSelectedBrand('All');
    setMaxPrice(260);
    setSortBy('featured');
    setSearchQuery('');
    onShowToast('All filters cleared');
  };

  const handleCycleSort = () => {
    const idx = SORT_OPTIONS.findIndex((s) => s.id === sortBy);
    const next = SORT_OPTIONS[(idx + 1) % SORT_OPTIONS.length];
    setSortBy(next.id);
    onShowToast(`Sorted by: ${next.label}`);
  };

  const handleListQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    if (!product.inStock) return;
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 950);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F3F4F6]">
      {/* Option 3 Sticky Top Bar */}
      <header className="sticky top-0 z-30 bg-[#F3F4F6]/95 backdrop-blur-md">
        <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onBackToHomepage}
            aria-label="Back to Option 3 homepage"
            className="w-11 h-11 rounded-full bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04] flex items-center justify-center shrink-0 hover:border-black/15 transition-colors"
          >
            <ArrowLeft className="w-[19px] h-[19px]" strokeWidth={1.9} />
          </motion.button>

          <div className="min-w-0 flex-1 text-center">
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeCategoryLabel}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.16 }}
                className="text-[17px] font-semibold tracking-[-0.02em] text-[#0D0E12] truncate leading-tight"
              >
                {activeCategoryLabel}
              </motion.h1>
            </AnimatePresence>
            <p className="text-[11.5px] font-medium text-[#6B7280] tabular-nums mt-0.5">
              {filteredProducts.length} of {ALL_PRODUCTS.length} items
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              onClick={() => {
                setSearchOpen((prev) => {
                  if (prev) setSearchQuery('');
                  return !prev;
                });
              }}
              aria-label={searchOpen ? 'Close search' : 'Open search'}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
                searchOpen
                  ? 'bg-[#DC1E2D] text-white shadow-sm'
                  : 'bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04]'
              }`}
            >
              {searchOpen ? (
                <X className="w-[18px] h-[18px]" strokeWidth={2} />
              ) : (
                <Search className="w-[19px] h-[19px]" strokeWidth={1.9} />
              )}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              onClick={onOpenCart}
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative w-11 h-11 rounded-full bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04] flex items-center justify-center hover:border-black/15 transition-colors"
            >
              <ShoppingCart className="w-[19px] h-[19px]" strokeWidth={1.9} />
              <AnimatePresence mode="popLayout">
                {cartCount > 0 ? (
                  <motion.span
                    key={`cart-${cartCount}`}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#DC1E2D] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs"
                  >
                    {cartCount > 99 ? '99+' : cartCount}
                  </motion.span>
                ) : (
                  <span
                    key="dot"
                    aria-hidden="true"
                    className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#DC1E2D]"
                  />
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="mx-4 mt-0.5 mb-2.5 p-2 bg-white rounded-2xl shadow-lg border border-black/[0.06]"
            >
              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 text-[#6B7280] absolute left-3.5 pointer-events-none"
                  strokeWidth={2}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search keyboards, mouse, chairs, GPU..."
                  autoFocus
                  className="w-full h-10 pl-10 pr-9 rounded-xl bg-[#F3F4F6] text-[13.5px] text-[#0D0E12] placeholder:text-[#6B7280] focus:outline-none focus:ring-1 focus:ring-[#DC1E2D] focus:bg-white transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-1.5 w-8 h-8 flex items-center justify-center text-[#6B7280] hover:text-[#0D0E12]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 pb-[106px] space-y-4">
        {/* Option 3 Elevated Filter Section Card */}
        <section aria-label="Filter section" className="px-4 pt-1">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[24px] bg-white p-3.5 shadow-[0_4px_20px_rgba(13,14,18,0.05)] border border-black/[0.04] space-y-3"
          >
            {/* Filter Header Row */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <h2 className="text-[16px] font-semibold tracking-[-0.02em] text-[#0D0E12]">
                  Filters
                </h2>
                {activeFilterCount > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#DC1E2D] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                    {activeFilterCount}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="h-8 px-2.5 rounded-full text-[12px] font-semibold text-[#DC1E2D] hover:bg-[#DC1E2D]/10 flex items-center gap-1 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" strokeWidth={2.2} />
                    <span>Reset</span>
                  </button>
                )}

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setFilterSheetOpen(true)}
                  className="h-8 px-3.5 rounded-full bg-[#0D0E12] hover:bg-black text-white text-[12px] font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>All Filters</span>
                </motion.button>
              </div>
            </div>

            {/* Quick Facet Strip: Availability, Price & Sort */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={handleCycleSort}
                className={`h-8 px-3 rounded-full text-[11.5px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  sortBy !== 'featured'
                    ? 'bg-[#0D0E12] text-white'
                    : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                }`}
              >
                <ArrowUpDown className="w-3 h-3 text-[#DC1E2D]" strokeWidth={2.2} />
                <span>{currentSort.shortLabel}</span>
              </button>

              {AVAILABILITY_OPTIONS.slice(1).map((opt) => {
                const isSelected = availability === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setAvailability((prev) => (prev === opt.id ? 'all' : opt.id))
                    }
                    className={`h-8 px-3 rounded-full text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#DC1E2D] text-white'
                        : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}

              {PRICE_RANGE_OPTIONS.slice(1).map((opt) => {
                const isSelected = priceRange === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setPriceRange((prev) => (prev === opt.id ? 'all' : opt.id))
                    }
                    className={`h-8 px-3 rounded-full text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#0D0E12] text-white'
                        : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Active Filter Chips Summary */}
            <AnimatePresence>
              {(selectedCategory !== 'all' ||
                selectedBrand !== 'All' ||
                maxPrice < 260 ||
                searchQuery.trim().length > 0) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-wrap items-center gap-1.5 pt-1"
                >
                  {selectedCategory !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory('all')}
                      className="h-7 px-2.5 rounded-full bg-[#DC1E2D]/10 text-[#DC1E2D] text-[11px] font-semibold flex items-center gap-1"
                    >
                      <span>Category: {selectedCategory}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {selectedBrand !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setSelectedBrand('All')}
                      className="h-7 px-2.5 rounded-full bg-[#DC1E2D]/10 text-[#DC1E2D] text-[11px] font-semibold flex items-center gap-1"
                    >
                      <span>Brand: {selectedBrand}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {maxPrice < 260 && (
                    <button
                      type="button"
                      onClick={() => setMaxPrice(260)}
                      className="h-7 px-2.5 rounded-full bg-[#DC1E2D]/10 text-[#DC1E2D] text-[11px] font-semibold flex items-center gap-1 tabular-nums"
                    >
                      <span>Max BD {maxPrice}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {searchQuery.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="h-7 px-2.5 rounded-full bg-[#0D0E12]/10 text-[#0D0E12] text-[11px] font-semibold flex items-center gap-1"
                    >
                      <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Results Header + Grid / List View Switcher */}
        <section
          aria-label="Results bar"
          className="px-4 flex items-center justify-between gap-2"
        >
          <p className="text-[13.5px] font-semibold text-[#0D0E12] tabular-nums">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'Product' : 'Products'}
          </p>

          <div
            role="group"
            aria-label="Layout view"
            className="h-9 p-1 rounded-full bg-white shadow-[0_2px_8px_rgba(13,14,18,0.04)] border border-black/[0.04] flex items-center gap-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`relative w-8 h-7 rounded-full flex items-center justify-center transition-colors ${
                viewMode === 'grid' ? 'text-white' : 'text-[#6B7280] hover:text-[#0D0E12]'
              }`}
            >
              {viewMode === 'grid' && (
                <motion.span
                  layoutId="listing-view-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#0D0E12]"
                />
              )}
              <LayoutGrid className="relative z-10 w-3.5 h-3.5" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`relative w-8 h-7 rounded-full flex items-center justify-center transition-colors ${
                viewMode === 'list' ? 'text-white' : 'text-[#6B7280] hover:text-[#0D0E12]'
              }`}
            >
              {viewMode === 'list' && (
                <motion.span
                  layoutId="listing-view-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#0D0E12]"
                />
              )}
              <List className="relative z-10 w-3.5 h-3.5" strokeWidth={2} />
            </button>
          </div>
        </section>

        {/* Product Catalog Results */}
        <section aria-label="Product catalog results" className="px-4">
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[22px] p-8 text-center shadow-[0_2px_14px_rgba(13,14,18,0.04)] border border-black/[0.04] flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-[#F3F4F6] text-[#6B7280] flex items-center justify-center">
                <Package className="w-6 h-6" strokeWidth={1.7} />
              </div>
              <div className="space-y-1">
                <p className="text-[15px] font-semibold text-[#0D0E12]">
                  No products match these filters
                </p>
                <p className="text-[12.5px] text-[#6B7280] max-w-[240px]">
                  Adjust your category, price range, brand, or availability filters.
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={handleResetFilters}
                className="mt-1 h-9 px-5 rounded-full bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[12.5px] font-semibold shadow-[0_4px_12px_rgba(220,30,45,0.22)] transition-colors"
              >
                Reset All Filters
              </motion.button>
            </motion.div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 gap-3.5">
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="option3"
                  index={idx}
                  isFavorite={favoriteIds.includes(product.id)}
                  onToggleFavorite={onToggleFavorite}
                  onAddToCart={onAddToCart}
                  onOpenProduct={onOpenProduct}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProducts.map((product, idx) => {
                const isFavorite = favoriteIds.includes(product.id);
                const isJustAdded = justAddedId === product.id;

                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(idx * 0.04, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => onOpenProduct(product)}
                    className="bg-white rounded-[22px] p-2.5 shadow-[0_2px_14px_rgba(13,14,18,0.04)] hover:shadow-[0_8px_22px_rgba(13,14,18,0.08)] border border-black/[0.04] flex items-center gap-3.5 cursor-pointer group transition-shadow"
                  >
                    <div className="relative w-[104px] h-[104px] rounded-[16px] bg-[#F3F4F6] overflow-hidden shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="min-w-0 flex-1 py-0.5 flex flex-col justify-between min-h-[96px]">
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
                          <span className="truncate">{product.section}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-semibold shrink-0 ${getBadgeTextColor(
                              product.badge
                            )}`}
                          >
                            {product.badge}
                          </span>
                        </div>
                        <h3 className="mt-1 text-[13.5px] font-semibold text-[#0D0E12] leading-[1.35] line-clamp-2">
                          {product.name}
                        </h3>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-[14.5px] font-bold tracking-[-0.01em] text-[#0D0E12] tabular-nums whitespace-nowrap">
                          {product.price}
                        </span>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.85 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFavorite(product.id);
                            }}
                            aria-label={
                              isFavorite
                                ? `Remove ${product.name} from favorites`
                                : `Add ${product.name} to favorites`
                            }
                            className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center transition-colors"
                          >
                            <Heart
                              className={`w-[15px] h-[15px] ${
                                isFavorite ? 'text-[#DC1E2D]' : 'text-[#0D0E12]'
                              }`}
                              strokeWidth={1.8}
                              fill={isFavorite ? 'currentColor' : 'none'}
                            />
                          </motion.button>

                          <motion.button
                            type="button"
                            whileTap={product.inStock ? { scale: 0.85 } : undefined}
                            onClick={(e) => handleListQuickAdd(e, product)}
                            disabled={!product.inStock}
                            aria-label={
                              product.inStock
                                ? `Add ${product.name} to cart`
                                : `${product.name} is out of stock`
                            }
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                              !product.inStock
                                ? 'bg-[#EAECEF] text-[#9CA3AF] cursor-not-allowed'
                                : isJustAdded
                                ? 'bg-[#0D0E12] text-white'
                                : 'bg-[#DC1E2D] hover:bg-[#C11624] text-white shadow-[0_3px_10px_rgba(220,30,45,0.22)]'
                            }`}
                          >
                            {isJustAdded ? (
                              <Check className="w-[14px] h-[14px]" strokeWidth={2.5} />
                            ) : (
                              <Plus className="w-[15px] h-[15px]" strokeWidth={2.4} />
                            )}
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Full Option 3 Filter Bottom Sheet */}
      <AnimatePresence>
        {filterSheetOpen && (
          <div className="fixed inset-0 z-50 flex justify-center items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setFilterSheetOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 35 }}
              className="relative z-10 w-full max-w-[460px] bg-white rounded-t-[26px] max-h-[86vh] flex flex-col shadow-2xl"
            >
              <div className="w-10 h-1 bg-[#D1D5DB] rounded-full mx-auto mt-3 mb-1" />
              <div className="px-5 py-3 flex items-center justify-between border-b border-black/[0.06]">
                <div>
                  <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#0D0E12]">
                    Filter Products
                  </h2>
                  <p className="text-[12px] text-[#6B7280] tabular-nums">
                    {filteredProducts.length} matching items
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFilterSheetOpen(false)}
                  aria-label="Close filter panel"
                  className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#4B5563]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                {/* Category */}
                <div className="space-y-2.5">
                  <p className="text-[13px] font-semibold text-[#0D0E12]">Category</p>
                  <div className="flex flex-wrap gap-2">
                    {LISTING_CATEGORIES.map((category) => {
                      const isActive = selectedCategory === category.id;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => setSelectedCategory(category.id)}
                          className={`h-9 px-3.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                            isActive
                              ? 'bg-[#DC1E2D] text-white'
                              : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          {category.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-semibold text-[#0D0E12]">Price Range</p>
                    <span className="text-[12px] font-bold text-[#DC1E2D] tabular-nums">
                      Up to BD {maxPrice}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={260}
                    step={5}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    aria-label="Maximum price in BD"
                    className="w-full accent-[#DC1E2D] cursor-pointer"
                  />
                  <div className="flex flex-wrap gap-2">
                    {PRICE_RANGE_OPTIONS.map((opt) => {
                      const isActive = priceRange === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPriceRange(opt.id)}
                          className={`h-9 px-3.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                            isActive
                              ? 'bg-[#0D0E12] text-white'
                              : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Availability */}
                <div className="space-y-2.5">
                  <p className="text-[13px] font-semibold text-[#0D0E12]">Availability</p>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABILITY_OPTIONS.map((opt) => {
                      const isActive = availability === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAvailability(opt.id)}
                          className={`h-9 px-3.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                            isActive
                              ? 'bg-[#DC1E2D] text-white'
                              : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Brand */}
                <div className="space-y-2.5">
                  <p className="text-[13px] font-semibold text-[#0D0E12]">Brand</p>
                  <div className="flex flex-wrap gap-2">
                    {BRAND_FILTERS.map((brand) => {
                      const isActive = selectedBrand === brand;
                      return (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => setSelectedBrand(brand)}
                          className={`h-9 px-3.5 rounded-full text-[12.5px] font-semibold transition-colors ${
                            isActive
                              ? 'bg-[#0D0E12] text-white'
                              : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          {brand}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sort By */}
                <div className="space-y-2.5">
                  <p className="text-[13px] font-semibold text-[#0D0E12]">Sort By</p>
                  <div className="grid grid-cols-2 gap-2">
                    {SORT_OPTIONS.map((opt) => {
                      const isActive = sortBy === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSortBy(opt.id)}
                          className={`h-10 px-3 rounded-2xl text-[12.5px] font-semibold flex items-center justify-between transition-colors ${
                            isActive
                              ? 'bg-[#DC1E2D]/10 text-[#DC1E2D] border border-[#DC1E2D]/30'
                              : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          <span className="truncate">{opt.label}</span>
                          {isActive && <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-black/[0.06] bg-white grid grid-cols-3 gap-2.5 pb-[calc(16px+env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="h-11 rounded-full bg-[#F3F4F6] text-[13px] font-semibold text-[#0D0E12] hover:bg-[#E5E7EB] transition-colors"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setFilterSheetOpen(false)}
                  className="col-span-2 h-11 rounded-full bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[13.5px] font-semibold shadow-[0_4px_14px_rgba(220,30,45,0.24)] transition-colors tabular-nums"
                >
                  Show {filteredProducts.length} Products
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
