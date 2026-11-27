import { useMemo, useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BottomNav, type NavTab } from './components/BottomNav';
import { ChairsPromoBanner } from './components/ChairsPromoBanner';
import {
  CartSheet,
  FavoritesSheet,
  MenuDrawer,
  ProductQuickView,
  ProfileSheet,
  type CartItem,
} from './components/InteractiveSheets';
import { MobileHeader, type DesignOption } from './components/MobileHeader';
import {
  Option3ListingPage,
  type ListingCategory,
} from './components/Option3ListingPage';
import { Option3ProductDetailPage } from './components/Option3ProductDetailPage';
import { ProductCard } from './components/ProductCard';
import { PromoSlider } from './components/PromoSlider';
import { SectionHeader } from './components/SectionHeader';
import { BrandSection, CategorySection } from './components/ShopSections';
import { SplashShowcase, type SplashOptionId } from './components/SplashScreens';
import { TrustAndHelpSection } from './components/TrustAndHelpSection';
import {
  ALL_PRODUCTS,
  CHAIRS_TABLES_PRODUCTS,
  KEYBOARD_PRODUCTS,
  MOUSE_PRODUCTS,
  NEW_ARRIVALS_PRODUCTS,
  type BrandItem,
  type CategoryItem,
  type Product,
} from './data/homepageData';

type QuickFilter = 'all' | 'new-arrivals' | 'keyboards' | 'chairs-tables' | 'mouse';

const QUICK_FILTERS: { id: QuickFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'keyboards', label: 'Keyboards' },
  { id: 'chairs-tables', label: 'Gaming Chairs & Tables' },
  { id: 'mouse', label: 'Mouse' },
];

export default function App() {
  const [screenMode, setScreenMode] = useState<
    'splash' | 'homepage' | 'option3-listing' | 'option3-pdp'
  >('option3-pdp');
  const [splashOption, setSplashOption] = useState<SplashOptionId>('reference');
  const [variant, setVariant] = useState<DesignOption>('option3');
  const [listingCategory, setListingCategory] = useState<ListingCategory>('all');
  const [pdpProduct, setPdpProduct] = useState<Product>(NEW_ARRIVALS_PRODUCTS[0]);
  const [pdpReturnTo, setPdpReturnTo] = useState<'homepage' | 'option3-listing'>(
    'option3-listing'
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<NavTab>('catalog');

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<QuickFilter>('all');
  const [inStockOnly, setInStockOnly] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2200);
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const favoriteProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => favoriteIds.includes(p.id)),
    [favoriteIds]
  );

  const filterStock = (products: Product[]) =>
    inStockOnly ? products.filter((p) => p.inStock) : products;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.section.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Removed from Favorites');
        return prev.filter((item) => item !== id);
      }
      showToast('Added to Favorites');
      return [...prev, id];
    });
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    if (!product.inStock) return;
    const safeQty = Math.max(1, quantity);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + safeQty }
            : item
        );
      }
      return [...prev, { product, quantity: safeQty }];
    });
    showToast(safeQty > 1 ? `Added ${safeQty} items to Cart` : 'Added to Cart');
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openOption3Listing = (category: ListingCategory = 'all') => {
    setVariant('option3');
    setListingCategory(category);
    setScreenMode('option3-listing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openOption3Pdp = (
    product: Product,
    returnTo: 'homepage' | 'option3-listing' = 'option3-listing'
  ) => {
    setVariant('option3');
    setPdpProduct(product);
    setPdpReturnTo(returnTo);
    setScreenMode('option3-pdp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNavTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'catalog') {
      if (screenMode === 'option3-listing') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (tab === 'favorites') {
      setFavoritesOpen(true);
    } else if (tab === 'cart') {
      setCartOpen(true);
    } else if (tab === 'profile') {
      setProfileOpen(true);
    } else if (tab === 'center') {
      if (screenMode === 'option3-listing') {
        setListingCategory('all');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        scrollToSection('section-new-arrivals');
      }
      showToast('Showing New Arrivals');
    }
  };

  const handleSelectCategory = (cat: CategoryItem) => {
    const next = selectedCategory === cat.id ? null : cat.id;
    setSelectedCategory(next);
    if (cat.id === 'motherboards') {
      scrollToSection('section-new-arrivals');
    } else if (next) {
      showToast(`Category: ${cat.name}`);
    }
  };

  const handleSelectBrand = (brand: BrandItem) => {
    const next = selectedBrand === brand.id ? null : brand.id;
    setSelectedBrand(next);
    if (next) {
      showToast(`Brand: ${brand.name}`);
    }
  };

  const handleContactAction = (method: 'WhatsApp' | 'Call') => {
    if (method === 'WhatsApp') {
      showToast('Connecting to WhatsApp support...');
    } else {
      showToast('Connecting to phone support...');
    }
  };

  const isOpt2 = variant === 'option2';
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';
  const showAll = isOpt4 || activeFilter === 'all';

  if (screenMode === 'splash') {
    return (
      <MotionConfig reducedMotion="user">
        <SplashShowcase
          selectedOption={splashOption}
          onSelectOption={setSplashOption}
          onOpenHomepage={() => setScreenMode('homepage')}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#EFEFF1] flex flex-col items-center">
        {/* Desktop preview switcher outside the mobile app viewport */}
        <div className="hidden sm:flex items-center gap-1 p-1 my-3 rounded-full bg-white border border-black/[0.08] shadow-xs">
          <button
            type="button"
            onClick={() => setScreenMode('splash')}
            className="px-3.5 py-1.5 rounded-full text-[12px] font-semibold text-[#DC1E2D] hover:bg-[#DC1E2D]/10 transition-colors"
          >
            Splash Screens
          </button>
          <span className="h-4 w-[1px] bg-black/10 mx-0.5" aria-hidden="true" />
          {(['option2', 'option3', 'option4'] as DesignOption[]).map((opt) => {
            const isActive = screenMode === 'homepage' && variant === opt;
            const label = opt.replace('option', 'Option ');
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setVariant(opt);
                  setScreenMode('homepage');
                }}
                className={`relative px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-[#6B7280] hover:text-[#0D0E12]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-variant-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                    className={`absolute inset-0 rounded-full ${
                      opt === 'option3' ? 'bg-[#DC1E2D]' : 'bg-[#0D0E12]'
                    }`}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => openOption3Listing('all')}
            className={`relative px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
              screenMode === 'option3-listing'
                ? 'text-white'
                : 'text-[#6B7280] hover:text-[#0D0E12]'
            }`}
          >
            {screenMode === 'option3-listing' && (
              <motion.span
                layoutId="desktop-variant-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#DC1E2D]"
              />
            )}
            <span className="relative z-10">Option 3 Listing</span>
          </button>
          <button
            type="button"
            onClick={() => openOption3Pdp(pdpProduct, 'option3-listing')}
            className={`relative px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
              screenMode === 'option3-pdp'
                ? 'text-white'
                : 'text-[#6B7280] hover:text-[#0D0E12]'
            }`}
          >
            {screenMode === 'option3-pdp' && (
              <motion.span
                layoutId="desktop-variant-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#DC1E2D]"
              />
            )}
            <span className="relative z-10">Option 3 Detail</span>
          </button>
        </div>

        <div
          className={`w-full max-w-[460px] min-h-screen sm:min-h-[calc(100vh-64px)] sm:shadow-[0_0_48px_rgba(13,14,18,0.08)] flex flex-col relative transition-colors duration-300 ${
            isOpt3 || screenMode === 'option3-listing' || screenMode === 'option3-pdp'
              ? 'bg-[#F3F4F6]'
              : 'bg-white'
          }`}
        >
          {screenMode === 'option3-pdp' ? (
            <Option3ProductDetailPage
              key={pdpProduct.id}
              product={pdpProduct}
              cartCount={cartCount}
              favoriteIds={favoriteIds}
              onBack={() => setScreenMode(pdpReturnTo)}
              onOpenCart={() => setCartOpen(true)}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              onSelectRelatedProduct={(rel) => openOption3Pdp(rel, pdpReturnTo)}
              onContactAction={handleContactAction}
              onShowToast={showToast}
            />
          ) : screenMode === 'option3-listing' ? (
            <Option3ListingPage
              key={listingCategory}
              initialCategory={listingCategory}
              cartCount={cartCount}
              favoriteIds={favoriteIds}
              onBackToHomepage={() => {
                setVariant('option3');
                setScreenMode('homepage');
              }}
              onOpenCart={() => setCartOpen(true)}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              onOpenProduct={(p) => openOption3Pdp(p, 'option3-listing')}
              onShowToast={showToast}
            />
          ) : (
            <>
          <MobileHeader
            variant={variant}
            cartCount={cartCount}
            searchOpen={searchOpen}
            searchQuery={searchQuery}
            onToggleMenu={() => setMenuOpen(true)}
            onToggleSearch={() => {
              setSearchOpen((prev) => {
                if (prev) setSearchQuery('');
                return !prev;
              });
            }}
            onSearchChange={setSearchQuery}
            onOpenCart={() => setCartOpen(true)}
          />

          <main className="flex-1 pb-[96px]">
            {/* Hero banner / framed showcase */}
            <PromoSlider
              variant={variant}
              onSelectSlide={(slideId) => {
                if (slideId === 'zotac-rtx-50') {
                  scrollToSection('section-new-arrivals');
                } else {
                  scrollToSection('section-chairs-tables');
                }
              }}
            />

            <div
              className={
                isOpt2
                  ? '-mt-6 relative z-10 bg-white rounded-t-[28px] pt-6 space-y-7'
                  : 'pt-6 space-y-7'
              }
            >
              {/* Option 3 filter header & red/white segmented pill tabs directly below banner */}
              {isOpt3 && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.36, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="px-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <AnimatePresence mode="wait">
                      <motion.h2
                        key={activeFilter}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="text-[19px] font-semibold tracking-[-0.02em] text-[#0D0E12] leading-tight"
                      >
                        {activeFilter === 'all'
                          ? 'New Arrivals'
                          : QUICK_FILTERS.find((f) => f.id === activeFilter)?.label}
                      </motion.h2>
                    </AnimatePresence>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        setInStockOnly((prev) => {
                          const next = !prev;
                          showToast(next ? 'Showing In Stock only' : 'Showing all items');
                          return next;
                        });
                      }}
                      aria-label="Filter in-stock items"
                      className={`px-3 py-1 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-colors ${
                        inStockOnly
                          ? 'bg-[#0D0E12] text-white'
                          : 'text-[#6B7280] hover:text-[#0D0E12]'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.8} />
                      <span>{inStockOnly ? 'In Stock' : 'View More'}</span>
                    </motion.button>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                    {QUICK_FILTERS.map((filter) => {
                      const isActive = activeFilter === filter.id;
                      return (
                        <motion.button
                          key={filter.id}
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => {
                            if (isActive && filter.id !== 'all') {
                              setActiveFilter('all');
                            } else {
                              setActiveFilter(filter.id);
                            }
                          }}
                          className={`relative h-9 px-4 rounded-full text-[12.5px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                            isActive
                              ? 'text-white'
                              : 'bg-white text-[#0D0E12] shadow-[0_2px_8px_rgba(13,14,18,0.04)] border border-black/[0.04] hover:border-black/15'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="opt3-filter-pill"
                              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#DC1E2D] shadow-[0_4px_12px_rgba(220,30,45,0.22)]"
                            />
                          )}
                          <span className="relative z-10">{filter.label}</span>
                          {isActive && filter.id !== 'all' && (
                            <X className="relative z-10 w-3.5 h-3.5 opacity-90" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Option 2 top filter header & chips */}
              {isOpt2 && (
                <div className="px-4">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h2 className="font-editorial italic text-[26px] font-medium tracking-[-0.015em] text-[#0D0E12] leading-tight">
                      {activeFilter === 'all'
                        ? 'New Arrivals'
                        : QUICK_FILTERS.find((f) => f.id === activeFilter)?.label}
                    </h2>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => {
                        setInStockOnly((prev) => {
                          const next = !prev;
                          showToast(next ? 'Showing In Stock only' : 'Showing all items');
                          return next;
                        });
                      }}
                      aria-label="Filter in-stock items"
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                        inStockOnly
                          ? 'bg-[#DC1E2D] text-white'
                          : 'text-[#0D0E12] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      <SlidersHorizontal className="w-[18px] h-[18px]" strokeWidth={1.8} />
                    </motion.button>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                    {QUICK_FILTERS.map((filter) => {
                      const isActive = activeFilter === filter.id;
                      return (
                        <motion.button
                          key={filter.id}
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => {
                            if (isActive && filter.id !== 'all') {
                              setActiveFilter('all');
                            } else {
                              setActiveFilter(filter.id);
                            }
                          }}
                          className={`relative h-9 px-3.5 rounded-full text-[12.5px] font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                            isActive
                              ? 'text-white'
                              : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="opt2-filter-pill"
                              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#0D0E12]"
                            />
                          )}
                          <span className="relative z-10">{filter.label}</span>
                          {isActive && filter.id !== 'all' ? (
                            <X className="relative z-10 w-3.5 h-3.5 opacity-85" />
                          ) : filter.id !== 'all' ? (
                            <ChevronDown className="relative z-10 w-3.5 h-3.5 opacity-60" />
                          ) : null}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              )}

              <AnimatePresence>
                {searchQuery.trim().length > 0 && (
                  <motion.section
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    aria-label="Search results"
                    className="px-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h2
                        className={
                          isOpt4
                            ? 'text-[19px] font-bold tracking-[-0.02em] text-[#0D0E12]'
                            : isOpt3
                            ? 'text-[19px] font-semibold tracking-[-0.02em] text-[#0D0E12]'
                            : 'font-editorial italic font-medium text-[22px] text-[#0D0E12]'
                        }
                      >
                        Results ({searchResults.length})
                      </h2>
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="text-[12.5px] font-semibold text-[#DC1E2D]"
                      >
                        Clear
                      </button>
                    </div>
                    {searchResults.length === 0 ? (
                      <div className="bg-white rounded-2xl p-6 text-center border border-black/[0.06]">
                        <p className="text-[13.5px] font-medium text-[#6B7280]">
                          No products matched &ldquo;{searchQuery}&rdquo;
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3.5">
                        {searchResults.map((product, idx) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            variant={variant}
                            index={idx}
                            isFavorite={favoriteIds.includes(product.id)}
                            onToggleFavorite={handleToggleFavorite}
                            onAddToCart={handleAddToCart}
                            onOpenProduct={(p) =>
                              isOpt3 ? openOption3Pdp(p, 'homepage') : setQuickViewProduct(p)
                            }
                          />
                        ))}
                      </div>
                    )}
                  </motion.section>
                )}
              </AnimatePresence>

              {/* Option 4 places Shop by Category right under the hero */}
              {isOpt4 && (
                <CategorySection
                  variant={variant}
                  selectedCategory={selectedCategory}
                  onSelectCategory={handleSelectCategory}
                  onViewMore={() => showToast('All Categories')}
                />
              )}

              {/* New Arrivals */}
              {(showAll || activeFilter === 'new-arrivals') && (
                <section
                  id="section-new-arrivals"
                  aria-label="New Arrivals"
                  className="px-4 scroll-mt-16"
                >
                  {isOpt4 && (
                    <SectionHeader
                      title="New Arrivals"
                      variant={variant}
                      onViewMore={() => setQuickViewProduct(NEW_ARRIVALS_PRODUCTS[0])}
                    />
                  )}
                  <div className="grid grid-cols-2 gap-3.5">
                    {filterStock(NEW_ARRIVALS_PRODUCTS).map((product, idx) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        variant={variant}
                        index={idx}
                        isFavorite={favoriteIds.includes(product.id)}
                        onToggleFavorite={handleToggleFavorite}
                        onAddToCart={handleAddToCart}
                        onOpenProduct={(p) =>
                          isOpt3 ? openOption3Pdp(p, 'homepage') : setQuickViewProduct(p)
                        }
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Option 2 & 3 place Shop by Category after New Arrivals */}
              {!isOpt4 && showAll && (
                <CategorySection
                  variant={variant}
                  selectedCategory={selectedCategory}
                  onSelectCategory={handleSelectCategory}
                  onViewMore={() => showToast('All Categories')}
                />
              )}

            {/* Keyboards */}
            {(showAll || activeFilter === 'keyboards') && (
              <section
                id="section-keyboards"
                aria-label="Keyboards"
                className="px-4 scroll-mt-16"
              >
                {showAll && (
                  <SectionHeader
                    title="Keyboards"
                    variant={variant}
                    onViewMore={() =>
                      isOpt3
                        ? openOption3Listing('Keyboards')
                        : setQuickViewProduct(KEYBOARD_PRODUCTS[0])
                    }
                  />
                )}
                <div className="grid grid-cols-2 gap-3.5">
                  {filterStock(KEYBOARD_PRODUCTS).map((product, idx) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      variant={variant}
                      index={idx}
                      isFavorite={favoriteIds.includes(product.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onAddToCart={handleAddToCart}
                      onOpenProduct={(p) =>
                        isOpt3 ? openOption3Pdp(p, 'homepage') : setQuickViewProduct(p)
                      }
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Gaming Chairs promotional banner */}
            {showAll && (
              <ChairsPromoBanner
                variant={variant}
                onClick={() => scrollToSection('section-chairs-tables')}
              />
            )}

            {/* Gaming Chairs & Tables */}
            {(showAll || activeFilter === 'chairs-tables') && (
              <section
                id="section-chairs-tables"
                aria-label="Gaming Chairs & Tables"
                className="px-4 scroll-mt-16"
              >
                {showAll && (
                  <SectionHeader
                    title="Gaming Chairs & Tables"
                    variant={variant}
                    onViewMore={() =>
                      isOpt3
                        ? openOption3Listing('Gaming Chairs & Tables')
                        : setQuickViewProduct(CHAIRS_TABLES_PRODUCTS[0])
                    }
                  />
                )}
                {filterStock(CHAIRS_TABLES_PRODUCTS).length === 0 ? (
                  <div className="bg-white rounded-2xl p-5 text-center border border-black/[0.05]">
                    <p className="text-[13px] font-medium text-[#6B7280]">
                      Currently Out of Stock
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3.5">
                    {filterStock(CHAIRS_TABLES_PRODUCTS).map((product, idx) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        variant={variant}
                        index={idx}
                        isFavorite={favoriteIds.includes(product.id)}
                        onToggleFavorite={handleToggleFavorite}
                        onAddToCart={handleAddToCart}
                        onOpenProduct={(p) =>
                          isOpt3 ? openOption3Pdp(p, 'homepage') : setQuickViewProduct(p)
                        }
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Mouse */}
            {(showAll || activeFilter === 'mouse') && (
              <section
                id="section-mouse"
                aria-label="Mouse"
                className="px-4 scroll-mt-16"
              >
                {showAll && (
                  <SectionHeader
                    title="Mouse"
                    variant={variant}
                    onViewMore={() =>
                      isOpt3
                        ? openOption3Listing('Mouse')
                        : setQuickViewProduct(MOUSE_PRODUCTS[0])
                    }
                  />
                )}
                <div className="grid grid-cols-2 gap-3.5">
                  {filterStock(MOUSE_PRODUCTS).map((product, idx) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      variant={variant}
                      index={idx}
                      isFavorite={favoriteIds.includes(product.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onAddToCart={handleAddToCart}
                      onOpenProduct={(p) =>
                        isOpt3 ? openOption3Pdp(p, 'homepage') : setQuickViewProduct(p)
                      }
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Shop by Brand */}
            <BrandSection
              variant={variant}
              selectedBrand={selectedBrand}
              onSelectBrand={handleSelectBrand}
              onViewMore={() => showToast('All Brands')}
            />

            {/* Safe Payment, One Year Warranty, Delivery & Support + Need any help? */}
            <div id="section-help" className="scroll-mt-16">
              <TrustAndHelpSection
                variant={variant}
                onContactAction={handleContactAction}
              />
            </div>
          </div>
        </main>
            </>
          )}

        {screenMode !== 'option3-pdp' && (
          <BottomNav
            variant={screenMode === 'option3-listing' ? 'option3' : variant}
            activeTab={activeTab}
            favoritesCount={favoriteIds.length}
            cartCount={cartCount}
            onSelectTab={handleSelectNavTab}
          />
        )}

        <AnimatePresence>
          {toastMessage && (
            <motion.div
              key={toastMessage}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              className="fixed bottom-[86px] left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#0D0E12] text-white text-[12.5px] font-medium shadow-lg whitespace-nowrap pointer-events-none"
            >
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>

        <MenuDrawer
          open={menuOpen}
          variant={variant}
          onChangeVariant={(next) => {
            setVariant(next);
            setScreenMode('homepage');
          }}
          onClose={() => setMenuOpen(false)}
          onNavigateSection={(sectionId) => {
            setScreenMode('homepage');
            window.setTimeout(() => scrollToSection(sectionId), 60);
          }}
          onOpenSplash={() => setScreenMode('splash')}
          onOpenOption3Listing={() => openOption3Listing('all')}
          onOpenOption3Pdp={() =>
            openOption3Pdp(
              pdpProduct,
              screenMode === 'homepage' && variant === 'option3'
                ? 'homepage'
                : 'option3-listing'
            )
          }
        />

        <CartSheet
          open={cartOpen}
          items={cartItems}
          onClose={() => {
            setCartOpen(false);
            setActiveTab('catalog');
          }}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={() => setCartItems([])}
        />

        <FavoritesSheet
          open={favoritesOpen}
          products={favoriteProducts}
          onClose={() => {
            setFavoritesOpen(false);
            setActiveTab('catalog');
          }}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
        />

        <ProductQuickView
          product={quickViewProduct}
          isFavorite={
            quickViewProduct ? favoriteIds.includes(quickViewProduct.id) : false
          }
          onClose={() => setQuickViewProduct(null)}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
        />

        <ProfileSheet
          open={profileOpen}
          onClose={() => {
            setProfileOpen(false);
            setActiveTab('catalog');
          }}
          onOpenHelp={() => scrollToSection('section-help')}
        />
      </div>
    </div>
    </MotionConfig>
  );
}
