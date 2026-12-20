import { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Menu, Search, User, X } from 'lucide-react';
import {
  CategorySlug,
  Product,
  STORE_CONTACT,
  formatINR,
} from '../data/catalog';
import { ToyVaultLogoMark, WhatsAppIcon } from './Icons';
import { SmartImage } from './SmartImage';

export type ActiveNavKey =
  | 'home'
  | 'shop'
  | 'rc'
  | 'diecast'
  | 'figures'
  | 'collectibles'
  | 'new';

interface HeaderProps {
  products: Product[];
  activeNav: ActiveNavKey;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  wishlistCount: number;
  onNavigateHome: () => void;
  onNavigateShop: (opts?: { cat?: CategorySlug; brand?: string; sort?: string }) => void;
  onNavigateProduct: (product: Product) => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
}

const NAV_ITEMS: { key: ActiveNavKey; label: string; action: 'home' | 'shop' | 'rc' | 'diecast' | 'figures' | 'collectibles' | 'new' }[] = [
  { key: 'home', label: 'Home', action: 'home' },
  { key: 'shop', label: 'Shop All', action: 'shop' },
  { key: 'rc', label: 'RC Vehicles', action: 'rc' },
  { key: 'diecast', label: 'Die-Cast Cars', action: 'diecast' },
  { key: 'figures', label: 'Action Figures', action: 'figures' },
  { key: 'collectibles', label: 'Collectibles', action: 'collectibles' },
  { key: 'new', label: 'New Arrivals', action: 'new' },
];

export function Header({
  products,
  activeNav,
  searchQuery,
  onSearchChange,
  wishlistCount,
  onNavigateHome,
  onNavigateShop,
  onNavigateProduct,
  onOpenAccount,
  onOpenWishlist,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [products, searchQuery]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function handleNavAction(action: (typeof NAV_ITEMS)[number]['action']) {
    setMobileOpen(false);
    setSearchOpen(false);
    if (action === 'home') onNavigateHome();
    else if (action === 'shop') onNavigateShop({ cat: 'all' });
    else if (action === 'rc') onNavigateShop({ cat: 'rc' });
    else if (action === 'diecast') onNavigateShop({ cat: 'diecast' });
    else if (action === 'figures') onNavigateShop({ cat: 'figures' });
    else if (action === 'collectibles') onNavigateShop({ cat: 'collectibles' });
    else if (action === 'new') onNavigateShop({ cat: 'all', sort: 'new' });
  }

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && searchQuery.trim()) {
      setSearchOpen(false);
      setMobileOpen(false);
      onNavigateShop({ cat: 'all' });
    } else if (e.key === 'Escape') {
      setSearchOpen(false);
    }
  }

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-brand-red text-on-brand-red py-2 px-gutter-md text-center">
        <p className="font-label text-label-md">
          Complimentary Express Delivery on Orders Over ₹2,499 &nbsp;•&nbsp; New POP RACE &amp; Bburago 1:18 Collector Editions Now In Stock
        </p>
      </div>

      {/* Shared Sticky Header */}
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex items-center justify-between gap-gutter-md h-20">
            {/* Mobile Menu Button + Logo */}
            <div className="flex items-center gap-gutter-sm shrink-0">
              <button
                type="button"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              <button
                type="button"
                onClick={onNavigateHome}
                className="flex items-center gap-3 shrink-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-light-primary rounded"
                aria-label="TOY VAULT — More Than Just Toys"
              >
                <ToyVaultLogoMark />
                <span className="flex flex-col">
                  <span className="font-title text-title-lg tracking-widest text-light-on-surface leading-none whitespace-nowrap">
                    TOY VAULT
                  </span>
                  <span className="font-label text-label-sm tracking-wider text-light-on-surface-variant leading-none mt-1 whitespace-nowrap">
                    MORE THAN JUST TOYS.
                  </span>
                </span>
              </button>
            </div>

            {/* Desktop Primary Navigation */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-md">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleNavAction(item.action)}
                    className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary ${
                      isActive
                        ? 'text-light-primary border-b-2 border-light-primary'
                        : 'text-light-on-surface hover:text-light-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Search + Utility Icons */}
            <div className="flex items-center gap-gutter-sm shrink-0">
              <div ref={searchContainerRef} className="relative hidden md:block w-48 xl:w-60">
                <label htmlFor="header-search" className="sr-only">
                  Search toys and collectibles
                </label>
                <Search
                  className="w-[18px] h-[18px] text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="header-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => {
                    if (searchQuery.trim()) setSearchOpen(true);
                  }}
                  onKeyDown={handleSearchKeyDown}
                  placeholder={
                    activeNav === 'shop'
                      ? 'Filter by model or brand...'
                      : 'Search cars, RC, figures...'
                  }
                  autoComplete="off"
                  className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-low pl-10 pr-gutter-md py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:bg-light-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />

                {searchOpen && searchQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 rounded-md border border-light-outline-variant bg-light-surface shadow-lg overflow-hidden z-50">
                    <div className="px-gutter-md py-2 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface-variant">
                        Suggested Matches
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onNavigateShop({ cat: 'all' });
                        }}
                        className="font-label text-label-sm text-light-primary hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    <ul className="divide-y divide-light-outline-variant">
                      {suggestions.length > 0 ? (
                        suggestions.map((m) => (
                          <li key={m.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setSearchOpen(false);
                                onNavigateProduct(m);
                              }}
                              className="w-full flex items-center gap-3 px-gutter-md py-2.5 hover:bg-light-surface-container-low text-left cursor-pointer transition-colors"
                            >
                              <div className="w-12 h-12 rounded border border-light-outline-variant/60 bg-light-surface p-1 flex items-center justify-center shrink-0 overflow-hidden">
                                <SmartImage
                                  src={m.img}
                                  alt={m.name}
                                  compact
                                  className="w-full h-full object-contain object-center"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="font-title text-title-md text-light-on-surface truncate">
                                  {m.name}
                                </p>
                                <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                                  {m.brand} &bull; {formatINR(m.price)}
                                </p>
                              </div>
                            </button>
                          </li>
                        ))
                      ) : (
                        <li className="px-gutter-md py-3 font-body text-body-md text-light-on-surface-variant">
                          No matching products found.
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenAccount}
                aria-label="My Account and Order Tracking"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
              >
                <User className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label={`Wishlist (${wishlistCount} saved)`}
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-light-primary text-light-primary' : ''}`}
                  aria-hidden="true"
                />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <a
                href={STORE_CONTACT.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order on WhatsApp ${STORE_CONTACT.whatsappDisplay}`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors duration-state-change shrink-0"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md">
            <div className="mb-gutter-md relative">
              <Search
                className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search TOY VAULT..."
                className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-low pl-9 pr-gutter-md py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </div>
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleNavAction(item.action)}
                    className={`font-label text-label-lg py-2 text-left cursor-pointer ${
                      isActive ? 'text-light-primary' : 'text-light-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <a
                href={STORE_CONTACT.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg py-2 text-light-primary"
              >
                Order on WhatsApp
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
