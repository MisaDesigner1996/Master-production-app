import { Menu, Search, ShoppingCart, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export type DesignOption = 'option2' | 'option3' | 'option4';

interface MobileHeaderProps {
  variant: DesignOption;
  cartCount: number;
  searchOpen: boolean;
  searchQuery: string;
  onToggleMenu: () => void;
  onToggleSearch: () => void;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
}

export function MobileHeader({
  variant,
  cartCount,
  searchOpen,
  searchQuery,
  onToggleMenu,
  onToggleSearch,
  onSearchChange,
  onOpenCart,
}: MobileHeaderProps) {
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  return (
    <header
      className={
        isOpt4
          ? 'sticky top-0 z-30 bg-white/95 backdrop-blur-md'
          : isOpt3
          ? 'sticky top-0 z-30 bg-[#F3F4F6]/95 backdrop-blur-md'
          : 'sticky top-0 z-30 h-0 overflow-visible pointer-events-none'
      }
    >
      <div
        className={`px-4 flex items-center justify-between ${
          isOpt4 ? 'pt-3.5 pb-3' : isOpt3 ? 'pt-3.5 pb-2.5' : 'pt-3.5 pb-2'
        }`}
      >
        <div className="pointer-events-auto flex items-center gap-3 min-w-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onToggleMenu}
            aria-label="Open navigation menu"
            className={`rounded-full flex items-center justify-center shrink-0 transition-colors ${
              isOpt4
                ? 'w-10 h-10 bg-[#F5F5F7] text-[#0D0E12] hover:bg-[#E5E7EB]'
                : isOpt3
                ? 'w-11 h-11 bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04]'
                : 'w-10 h-10 text-white bg-black/25 backdrop-blur-xs hover:bg-black/40'
            }`}
          >
            <Menu className="w-[19px] h-[19px]" strokeWidth={1.9} />
          </motion.button>

          {isOpt4 && (
            <button
              type="button"
              onClick={onToggleMenu}
              className="text-left min-w-0 leading-tight"
            >
              <p className="text-[14px] font-semibold text-[#0D0E12] truncate">
                Guest Account
              </p>
              <p className="text-[11.5px] font-normal text-[#8E8E93] truncate mt-0.5">
                Saudi Arabia, Kuwait, Oman
              </p>
            </button>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onToggleSearch}
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            className={`rounded-full flex items-center justify-center transition-colors ${
              isOpt3 ? 'w-11 h-11' : 'w-10 h-10'
            } ${
              searchOpen
                ? 'bg-[#DC1E2D] text-white shadow-sm'
                : isOpt4
                ? 'bg-[#F5F5F7] text-[#0D0E12] hover:bg-[#E5E7EB]'
                : isOpt3
                ? 'bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04]'
                : 'backdrop-blur-xs text-white bg-black/25 hover:bg-black/40'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {searchOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <X className="w-[18px] h-[18px]" strokeWidth={2} />
                </motion.span>
              ) : (
                <motion.span
                  key="search"
                  initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <Search className="w-[18px] h-[18px]" strokeWidth={1.85} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={onOpenCart}
            aria-label={`Shopping cart, ${cartCount} items`}
            className={`relative rounded-full flex items-center justify-center transition-colors ${
              isOpt4
                ? 'w-10 h-10 bg-[#F5F5F7] text-[#0D0E12] hover:bg-[#E5E7EB]'
                : isOpt3
                ? 'w-11 h-11 bg-white text-[#0D0E12] shadow-[0_2px_10px_rgba(13,14,18,0.06)] border border-black/[0.04]'
                : 'w-10 h-10 backdrop-blur-xs text-white bg-black/25 hover:bg-black/40'
            }`}
          >
            <ShoppingCart className="w-[18px] h-[18px]" strokeWidth={1.85} />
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
              ) : isOpt3 || isOpt4 ? (
                <span
                  key="dot"
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#DC1E2D]"
                />
              ) : null}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="pointer-events-auto mx-4 mt-1 mb-2 p-2 bg-white shadow-xl border border-black/[0.08] rounded-2xl"
          >
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3.5 pointer-events-none"
                strokeWidth={2}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products, categories, brands..."
                autoFocus
                className="w-full h-10 pl-10 pr-9 bg-[#F3F4F6] text-[13.5px] text-[#0D0E12] placeholder:text-[#6B7280] focus:outline-none focus:ring-1 focus:ring-[#DC1E2D] focus:bg-white transition-all rounded-xl"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-1.5 min-w-[30px] min-h-[30px] flex items-center justify-center text-[#6B7280] hover:text-[#0D0E12]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
