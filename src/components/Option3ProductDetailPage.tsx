import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Headphones,
  Heart,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Truck,
  Wallet,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_PRODUCTS, type Product } from '../data/homepageData';
import { ProductCard } from './ProductCard';

type DetailTab = 'overview' | 'specs' | 'delivery';

interface ProductMeta {
  brand: string;
  summary: string;
  highlights: string[];
  variants: string[];
  specs: { label: string; value: string }[];
}

const PRODUCT_DETAILS_MAP: Record<string, ProductMeta> = {
  'rx-9060-xt': {
    brand: 'PowerColor',
    summary:
      'Compact high-efficiency graphics card built for smooth 1440p gaming, crisp frame pacing, and quiet thermal control inside modern builds.',
    highlights: [
      'Dual-fan precision cooling shroud with low-noise profile',
      'PCIe interface ready for next-generation gaming motherboards',
      'Backed by Master Production One Year Warranty',
    ],
    variants: ['Standard Edition', 'Factory OC'],
    specs: [
      { label: 'Brand', value: 'PowerColor' },
      { label: 'Category', value: 'New Arrivals' },
      { label: 'Cooling', value: 'Dual Axial Fan' },
      { label: 'Warranty', value: '1 Year Official' },
    ],
  },
  'b650m-gaming': {
    brand: 'GIGABYTE',
    summary:
      'Micro-ATX AM5 motherboard engineered with integrated Wi-Fi connectivity, reinforced PCIe slot, and dependable power delivery for gaming rigs.',
    highlights: [
      'Integrated high-speed Wi-Fi and low-latency gaming LAN',
      'Thermal armor over VRM and M.2 storage slots',
      'Clean black PCB layout tailored for compact builds',
    ],
    variants: ['AM5 Wi-Fi', 'Standard Micro-ATX'],
    specs: [
      { label: 'Brand', value: 'GIGABYTE' },
      { label: 'Form Factor', value: 'Micro-ATX' },
      { label: 'Wireless', value: 'Built-in Wi-Fi' },
      { label: 'Warranty', value: '1 Year Official' },
    ],
  },
  'corsair-570x': {
    brand: 'Corsair',
    summary:
      'Iconic tempered-glass chassis frame featuring vivid RGB fan illumination, clean internal cable routing channels, and high-airflow mesh intake.',
    highlights: [
      'Four-sided tempered glass panels with steel frame',
      'Pre-installed synchronized RGB cooling fans',
      'Spacious interior supporting full-length GPUs',
    ],
    variants: ['RGB Tempered Glass', 'Stealth Black'],
    specs: [
      { label: 'Brand', value: 'Corsair' },
      { label: 'Series', value: 'Crystal 570X RGB' },
      { label: 'Material', value: 'Steel / Tempered Glass' },
      { label: 'Warranty', value: '1 Year Official' },
    ],
  },
  'corsair-4000d': {
    brand: 'Corsair',
    summary:
      'Mid-tower airflow case designed with a perforated front panel, guided cable management system, and synchronized RGB intake fans.',
    highlights: [
      'High-airflow perforated steel front panel',
      'RapidRoute cable management channel for clean builds',
      'Supports 360mm front radiator configurations',
    ],
    variants: ['Black Airflow', 'White Airflow'],
    specs: [
      { label: 'Brand', value: 'Corsair' },
      { label: 'Series', value: 'iCUE 4000D RGB' },
      { label: 'Chassis', value: 'Mid-Tower ATX' },
      { label: 'Warranty', value: '1 Year Official' },
    ],
  },
  'eureka-rgb': {
    brand: 'Eureka Gaming',
    summary:
      'Ergonomic spectrum RGB gaming desk featuring full-surface edge lighting, durable carbon-textured desktop, and integrated cable tray.',
    highlights: [
      'Spectrum RGB side-rail illumination',
      'Reinforced steel frame for dual-monitor setups',
      'Dedicated under-desk cable management routing',
    ],
    variants: ['Spectrum RGB', 'Standard Edition'],
    specs: [
      { label: 'Brand', value: 'Eureka Gaming' },
      { label: 'Category', value: 'Gaming Chairs & Tables' },
      { label: 'Lighting', value: 'Spectrum RGB' },
      { label: 'Warranty', value: '1 Year Official' },
    ],
  },
  'scorpio-chair-v2': {
    brand: 'Mastermind',
    summary:
      'Sculpted high-back gaming chair engineered for extended competitive sessions with high-density foam cushioning and adjustable lumbar support.',
    highlights: [
      'High-back ergonomic bolster with breathable finish',
      'Multi-angle recline lock and smooth caster wheels',
      'Signature Mastermind black & crimson stitching',
    ],
    variants: ['Black / Red', 'Stealth Black'],
    specs: [
      { label: 'Brand', value: 'Mastermind' },
      { label: 'Model', value: 'Scorpio V2' },
      { label: 'Category', value: 'Gaming Chairs & Tables' },
      { label: 'Warranty', value: '1 Year Official' },
    ],
  },
  'aoc-gm500': {
    brand: 'AOC',
    summary:
      'Lightweight precision gaming mouse equipped with an optical 5000 DPI sensor, responsive switches, and customizable RGB light strip.',
    highlights: [
      'Optical 5000 DPI precision tracking sensor',
      'Ergonomic sculpted shell for palm or claw grip',
      'Braided flexible cable for drag-free flicks',
    ],
    variants: ['5000 DPI Black', 'RGB Edition'],
    specs: [
      { label: 'Brand', value: 'AOC' },
      { label: 'Model', value: 'GM500' },
      { label: 'Sensor', value: '5000 DPI Optical' },
      { label: 'Warranty', value: '1 Year Official' },
    ],
  },
  'scorpio-mouse-rgb': {
    brand: 'Mastermind',
    summary:
      'Ultra-responsive 16000 DPI RGB gaming mouse crafted for competitive accuracy, instant DPI switching, and dynamic underglow lighting.',
    highlights: [
      'Pro-grade 16000 DPI optical tracking sensor',
      'On-the-fly DPI stage toggle buttons',
      'Dynamic RGB rim illumination',
    ],
    variants: ['16000 DPI Black', '16000 DPI Crimson'],
    specs: [
      { label: 'Brand', value: 'Mastermind' },
      { label: 'Model', value: 'Scorpio RGB' },
      { label: 'Sensitivity', value: '16000 DPI' },
      { label: 'Warranty', value: '1 Year Official' },
    ],
  },
};

const GALLERY_ANGLES = [
  { id: 'front', label: 'Overview', imgClass: 'object-cover scale-100 object-center' },
  { id: 'detail', label: 'Close-Up', imgClass: 'object-cover scale-[1.24] object-center' },
  { id: 'angle', label: 'Detail', imgClass: 'object-cover scale-[1.16] object-right-bottom' },
];

interface Option3ProductDetailPageProps {
  product: Product;
  cartCount: number;
  favoriteIds: string[];
  onBack: () => void;
  onOpenCart: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onSelectRelatedProduct: (product: Product) => void;
  onContactAction: (method: 'WhatsApp' | 'Call') => void;
  onShowToast: (msg: string) => void;
}

function getBadgeStyle(badge: Product['badge']) {
  switch (badge) {
    case 'New':
      return 'bg-[#0D0E12]/90 text-white';
    case 'In Stock':
      return 'bg-white/95 text-[#0D0E12] border border-black/[0.06]';
    case 'Out of Stock':
      return 'bg-[#F3F4F6]/95 text-[#6B7280] border border-black/[0.06]';
    case 'Sale':
      return 'bg-[#DC1E2D] text-white';
  }
}

export function Option3ProductDetailPage({
  product,
  cartCount,
  favoriteIds,
  onBack,
  onOpenCart,
  onToggleFavorite,
  onAddToCart,
  onSelectRelatedProduct,
  onContactAction,
  onShowToast,
}: Option3ProductDetailPageProps) {
  const [selectedAngle, setSelectedAngle] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const meta = PRODUCT_DETAILS_MAP[product.id] ?? {
    brand: 'Master Production',
    summary: 'Precision computer hardware and gaming gear backed by One Year Warranty.',
    highlights: [
      'Verified genuine hardware',
      'Safe Payment & fast regional shipping',
      'One Year Warranty included',
    ],
    variants: ['Standard Edition'],
    specs: [
      { label: 'Category', value: product.section },
      { label: 'Status', value: product.badge },
      { label: 'Warranty', value: '1 Year Official' },
    ],
  };

  const isFavorite = favoriteIds.includes(product.id);

  const relatedProducts = useMemo(() => {
    const sameSection = ALL_PRODUCTS.filter(
      (p) => p.id !== product.id && p.section === product.section
    );
    const others = ALL_PRODUCTS.filter(
      (p) => p.id !== product.id && p.section !== product.section
    );
    return [...sameSection, ...others].slice(0, 4);
  }, [product]);

  const totalNumeric = product.numericPrice * quantity;

  const handleAdd = () => {
    if (!product.inStock) return;
    onAddToCart(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch {
      // Ignore clipboard permission errors in sandboxed iframes
    }
    onShowToast('Product link ready to share');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F3F4F6]">
      {/* Sticky Option 3 PDP Header */}
      <header className="sticky top-0 z-30 bg-[#F3F4F6]/95 backdrop-blur-md">
        <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onBack}
            aria-label="Go back"
            className="w-11 h-11 rounded-full bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04] flex items-center justify-center shrink-0 hover:border-black/15 transition-colors"
          >
            <ArrowLeft className="w-[19px] h-[19px]" strokeWidth={1.9} />
          </motion.button>

          <div className="min-w-0 flex-1 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#DC1E2D] truncate">
              {meta.brand}
            </p>
            <p className="text-[15.5px] font-semibold tracking-[-0.02em] text-[#0D0E12] truncate leading-tight">
              Product Details
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              onClick={handleShare}
              aria-label="Share product"
              className="w-11 h-11 rounded-full bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04] flex items-center justify-center hover:border-black/15 transition-colors"
            >
              <Share2 className="w-[18px] h-[18px]" strokeWidth={1.9} />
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
      </header>

      <main className="flex-1 pb-[110px] space-y-4">
        {/* Framed White Product Gallery Showcase Card */}
        <section aria-label="Product gallery" className="px-4 pt-1">
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[24px] bg-white p-2.5 shadow-[0_4px_22px_rgba(13,14,18,0.05)] border border-black/[0.04]"
          >
            <div className="relative w-full h-[288px] rounded-[18px] overflow-hidden bg-[#F3F4F6]">
              {!imgError ? (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${product.id}-${selectedAngle}`}
                    src={product.image}
                    alt={`${product.name} - ${GALLERY_ANGLES[selectedAngle].label}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    initial={{ opacity: 0.45, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.45 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full h-full transition-transform duration-300 ${GALLERY_ANGLES[selectedAngle].imgClass}`}
                  />
                </AnimatePresence>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#9CA3AF]">
                  <Package className="w-10 h-10" strokeWidth={1.6} />
                  <span className="text-[12.5px] font-medium px-6 text-center">
                    {product.name}
                  </span>
                </div>
              )}

              <span
                className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.01em] backdrop-blur-xs shadow-xs ${getBadgeStyle(
                  product.badge
                )}`}
              >
                {product.badge}
              </span>

              <motion.button
                type="button"
                whileTap={{ scale: 0.84 }}
                onClick={() => onToggleFavorite(product.id)}
                aria-label={
                  isFavorite
                    ? `Remove ${product.name} from favorites`
                    : `Add ${product.name} to favorites`
                }
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs shadow-sm flex items-center justify-center transition-colors"
              >
                <motion.span
                  animate={isFavorite ? { scale: [1, 1.32, 1] } : { scale: 1 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="flex items-center justify-center"
                >
                  <Heart
                    className={`w-[18px] h-[18px] transition-colors ${
                      isFavorite ? 'text-[#DC1E2D]' : 'text-[#0D0E12]'
                    }`}
                    strokeWidth={1.85}
                    fill={isFavorite ? 'currentColor' : 'none'}
                  />
                </motion.span>
              </motion.button>
            </div>

            {/* Thumbnail Angle Switcher Row */}
            <div className="pt-2.5 px-0.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {GALLERY_ANGLES.map((angle, idx) => {
                  const isActive = selectedAngle === idx;
                  return (
                    <button
                      key={angle.id}
                      type="button"
                      onClick={() => setSelectedAngle(idx)}
                      aria-label={`View ${angle.label}`}
                      className={`relative w-14 h-12 rounded-[12px] overflow-hidden bg-[#F3F4F6] border-2 transition-all ${
                        isActive
                          ? 'border-[#DC1E2D] shadow-xs'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className={`w-full h-full ${angle.imgClass}`}
                      />
                    </button>
                  );
                })}
              </div>

              <span className="text-[11.5px] font-semibold text-[#6B7280] tabular-nums pr-1">
                {selectedAngle + 1} / {GALLERY_ANGLES.length}
              </span>
            </div>
          </motion.div>
        </section>

        {/* Contiguous Purchase Info & Variant Card */}
        <section aria-label="Product summary and options" className="px-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[24px] bg-white p-4 shadow-[0_2px_14px_rgba(13,14,18,0.04)] border border-black/[0.04] space-y-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#6B7280]">
                <span>{meta.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.section}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    product.inStock ? 'text-[#0D0E12] font-semibold' : 'text-[#DC1E2D] font-semibold'
                  }
                >
                  {product.inStock ? 'Ready to Ship' : 'Currently Unavailable'}
                </span>
              </div>

              <h1 className="text-[20px] font-bold tracking-[-0.02em] text-[#0D0E12] leading-[1.26]">
                {product.name}
              </h1>
            </div>

            {/* Price & Quantity Row */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <div>
                <p className="text-[11px] font-medium text-[#6B7280]">Unit Price</p>
                <p className="text-[24px] font-bold tracking-[-0.02em] text-[#0D0E12] tabular-nums leading-tight">
                  {product.price}
                </p>
              </div>

              <div className="h-10 px-1.5 rounded-full bg-[#F3F4F6] border border-black/[0.04] flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={product.inStock && quantity > 1 ? { scale: 0.86 } : undefined}
                  disabled={!product.inStock || quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-7 h-7 rounded-full bg-white text-[#0D0E12] shadow-2xs flex items-center justify-center disabled:opacity-40"
                >
                  <Minus className="w-3.5 h-3.5" strokeWidth={2.2} />
                </motion.button>
                <span className="min-w-[20px] text-center text-[13.5px] font-bold text-[#0D0E12] tabular-nums">
                  {quantity}
                </span>
                <motion.button
                  type="button"
                  whileTap={product.inStock ? { scale: 0.86 } : undefined}
                  disabled={!product.inStock}
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-7 h-7 rounded-full bg-white text-[#0D0E12] shadow-2xs flex items-center justify-center disabled:opacity-40"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
                </motion.button>
              </div>
            </div>

            {/* Edition / Configuration Chips */}
            <div className="pt-2 border-t border-black/[0.05] space-y-2">
              <p className="text-[12.5px] font-semibold text-[#0D0E12]">Edition</p>
              <div className="flex flex-wrap gap-2">
                {meta.variants.map((variantLabel, idx) => {
                  const isActive = selectedVariantIdx === idx;
                  return (
                    <button
                      key={variantLabel}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`relative h-9 px-4 rounded-full text-[12.5px] font-semibold transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'bg-[#F3F4F6] text-[#0D0E12] hover:bg-[#E5E7EB]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="pdp-variant-pill"
                          transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#0D0E12]"
                        />
                      )}
                      <span className="relative z-10">{variantLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Trust Strip */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-[16px] bg-[#F3F4F6] px-3 py-2.5 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-white text-[#DC1E2D] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" strokeWidth={2} />
                </span>
                <span className="text-[11.5px] font-semibold text-[#0D0E12] leading-tight">
                  One Year Warranty
                </span>
              </div>

              <div className="rounded-[16px] bg-[#F3F4F6] px-3 py-2.5 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-white text-[#0D0E12] flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4" strokeWidth={2} />
                </span>
                <span className="text-[11.5px] font-semibold text-[#0D0E12] leading-tight">
                  GCC Fast Delivery
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Tabbed Overview, Specifications & Delivery Card */}
        <section aria-label="Product specifications and delivery" className="px-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[24px] bg-white p-4 shadow-[0_2px_14px_rgba(13,14,18,0.04)] border border-black/[0.04] space-y-4"
          >
            <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#F3F4F6]">
              {(
                [
                  { id: 'overview', label: 'Overview' },
                  { id: 'specs', label: 'Specs' },
                  { id: 'delivery', label: 'Delivery' },
                ] as { id: DetailTab; label: string }[]
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative h-8 rounded-full text-[12px] font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-[#6B7280] hover:text-[#0D0E12]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pdp-tab-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#DC1E2D] shadow-[0_3px_10px_rgba(220,30,45,0.22)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="tab-overview"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3"
                >
                  <p className="text-[13.5px] text-[#4B5563] leading-[1.55]">
                    {meta.summary}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {meta.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] font-medium text-[#0D0E12]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#DC1E2D]/10 text-[#DC1E2D] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" strokeWidth={2.6} />
                        </span>
                        <span className="leading-[1.4]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {activeTab === 'specs' && (
                <motion.div
                  key="tab-specs"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="divide-y divide-black/[0.06]"
                >
                  {meta.specs.map((row) => (
                    <div
                      key={row.label}
                      className="py-2.5 first:pt-0.5 last:pb-0.5 flex items-center justify-between gap-4 text-[13px]"
                    >
                      <span className="font-medium text-[#6B7280]">{row.label}</span>
                      <span className="font-semibold text-[#0D0E12] text-right tabular-nums">
                        {row.value}
                      </span>
                    </div>
                  ))}
                  <div className="py-2.5 last:pb-0.5 flex items-center justify-between gap-4 text-[13px]">
                    <span className="font-medium text-[#6B7280]">Price</span>
                    <span className="font-bold text-[#DC1E2D] text-right tabular-nums">
                      {product.price}
                    </span>
                  </div>
                </motion.div>
              )}

              {activeTab === 'delivery' && (
                <motion.div
                  key="tab-delivery"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 text-[13px] font-medium text-[#0D0E12]">
                      <Wallet className="w-4 h-4 text-[#DC1E2D] shrink-0" strokeWidth={2} />
                      <span>Safe Payment</span>
                    </div>
                    <div className="flex items-center gap-3 text-[13px] font-medium text-[#0D0E12]">
                      <Truck className="w-4 h-4 text-[#DC1E2D] shrink-0" strokeWidth={2} />
                      <span>Delivery to Saudi Arabia, Kuwait, Oman</span>
                    </div>
                    <div className="flex items-center gap-3 text-[13px] font-medium text-[#0D0E12]">
                      <Headphones className="w-4 h-4 text-[#DC1E2D] shrink-0" strokeWidth={2} />
                      <span>Support over Chat</span>
                    </div>
                  </div>

                  <div className="pt-2 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onContactAction('WhatsApp')}
                      className="h-10 rounded-full bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={2} />
                      <span>WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onContactAction('Call')}
                      className="h-10 rounded-full bg-[#0D0E12] hover:bg-black text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Phone className="w-4 h-4" strokeWidth={2} />
                      <span>Call</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Related Products Section */}
        <section aria-label="Related products" className="px-4 pt-1">
          <div className="flex items-baseline justify-between gap-3 mb-3.5">
            <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-[#0D0E12]">
              You May Also Like
            </h2>
            <span className="text-[12px] font-medium text-[#6B7280]">
              {product.section}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {relatedProducts.map((rel, idx) => (
              <ProductCard
                key={rel.id}
                product={rel}
                variant="option3"
                index={idx}
                isFavorite={favoriteIds.includes(rel.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={(p) => onAddToCart(p, 1)}
                onOpenProduct={onSelectRelatedProduct}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Sticky Option 3 Bottom Purchase Dock */}
      <div className="fixed bottom-3.5 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[428px] z-40 pb-[env(safe-area-inset-bottom)]">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="h-[68px] rounded-[26px] bg-white shadow-[0_10px_30px_rgba(13,14,18,0.12)] border border-black/[0.05] px-3.5 flex items-center justify-between gap-3"
        >
          <div className="min-w-0 pl-1">
            <p className="text-[10.5px] font-medium text-[#6B7280] uppercase tracking-[0.04em]">
              Total ({quantity}x)
            </p>
            <p className="text-[17px] font-bold tracking-[-0.02em] text-[#0D0E12] tabular-nums truncate">
              BD {totalNumeric.toFixed(3)}
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={product.inStock ? { scale: 0.96 } : undefined}
            disabled={!product.inStock}
            onClick={handleAdd}
            className={`h-11 px-6 rounded-full text-[13.5px] font-semibold flex items-center justify-center gap-2 shrink-0 transition-colors ${
              !product.inStock
                ? 'bg-[#EAECEF] text-[#9CA3AF] cursor-not-allowed'
                : justAdded
                ? 'bg-[#0D0E12] text-white'
                : 'bg-[#DC1E2D] hover:bg-[#C11624] text-white shadow-[0_4px_14px_rgba(220,30,45,0.26)]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" strokeWidth={2.5} />
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" strokeWidth={2.1} />
                <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
              </>
            )}
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
