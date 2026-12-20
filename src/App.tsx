/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CSV_ASSET_PATH,
  CategorySlug,
  Product,
} from './data/catalog';
import {
  ParsedCatalogResult,
  loadShopifyCatalog,
} from './lib/shopifyCsv';
import { ActiveNavKey, Header } from './components/Header';
import { Footer } from './components/Footer';
import {
  AccountModal,
  InfoModal,
  WishlistDrawer,
} from './components/Overlays';
import { HomePage } from './pages/HomePage';
import { ShopAllPage, SortOption } from './pages/ShopAllPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

type RouteState =
  | { page: 'home' }
  | { page: 'shop' }
  | { page: 'product'; slug: string };

const WISHLIST_STORAGE_KEY = 'toy_vault_wishlist_v2';

function loadWishlist(): Set<string> {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((id): id is string => typeof id === 'string'));
    }
  } catch {
    // Ignore storage read errors
  }
  return new Set();
}

function parseHash(): {
  route: RouteState;
  cat: CategorySlug;
  brands: string[];
  sort: SortOption;
} {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = hash.split('?');
  const params = new URLSearchParams(queryPart ?? '');

  if (pathPart.startsWith('/product/')) {
    const slug = decodeURIComponent(pathPart.slice('/product/'.length));
    if (slug) {
      return {
        route: { page: 'product', slug },
        cat: 'all',
        brands: [],
        sort: 'popular',
      };
    }
  }

  if (pathPart === '/shop') {
    const rawCat = (params.get('cat') ?? 'all') as CategorySlug;
    const validCats: CategorySlug[] = [
      'all',
      'rc',
      'diecast',
      'hot-wheels',
      'construction',
      'rc-aviation',
      'figures',
      'collectibles',
      'garages',
    ];
    const cat: CategorySlug = validCats.includes(rawCat) ? rawCat : 'all';
    const rawBrand = params.get('brand');
    const brands = rawBrand
      ? rawBrand
          .split(',')
          .map((b) => b.trim())
          .filter(Boolean)
      : [];
    const rawSort = params.get('sort') as SortOption | null;
    const validSorts: SortOption[] = ['popular', 'price-asc', 'price-desc', 'new'];
    const sort: SortOption = rawSort && validSorts.includes(rawSort) ? rawSort : 'popular';
    return { route: { page: 'shop' }, cat, brands, sort };
  }

  return { route: { page: 'home' }, cat: 'all', brands: [], sort: 'popular' };
}

const EMPTY_CATEGORY_COUNTS: Record<CategorySlug, number> = {
  all: 0,
  rc: 0,
  diecast: 0,
  'hot-wheels': 0,
  construction: 0,
  'rc-aviation': 0,
  figures: 0,
  collectibles: 0,
  garages: 0,
};

export default function App() {
  const initial = useMemo(() => parseHash(), []);
  const [catalog, setCatalog] = useState<ParsedCatalogResult | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const [route, setRoute] = useState<RouteState>(initial.route);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>(initial.cat);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(initial.brands);
  const [sortBy, setSortBy] = useState<SortOption>(initial.sort);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(() => loadWishlist());
  const [accountOpen, setAccountOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [infoModalId, setInfoModalId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoadError(null);

    loadShopifyCatalog(CSV_ASSET_PATH)
      .then((result) => {
        if (cancelled) return;
        setCatalog(result);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLoadError(
          err instanceof Error ? err.message : 'Unable to load product catalogue.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(Array.from(wishlistIds))
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    function handleHashChange() {
      const parsed = parseHash();
      setRoute(parsed.route);
      if (parsed.route.page === 'shop') {
        setSelectedCategory(parsed.cat);
        setSelectedBrands(parsed.brands);
        setSortBy(parsed.sort);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const syncShopHash = useCallback(
    (cat: CategorySlug, brands: string[], sort: SortOption) => {
      const params = new URLSearchParams();
      if (cat !== 'all') params.set('cat', cat);
      if (brands.length > 0) params.set('brand', brands.join(','));
      if (sort !== 'popular') params.set('sort', sort);
      const qs = params.toString();
      const target = `#/shop${qs ? `?${qs}` : ''}`;
      if (window.location.hash !== target) {
        window.location.hash = target;
      }
    },
    []
  );

  const products = catalog?.products ?? [];
  const brands = catalog?.brands ?? [];
  const categoryCounts = catalog?.categoryCounts ?? EMPTY_CATEGORY_COUNTS;

  const activeProduct: Product | undefined =
    route.page === 'product'
      ? products.find((p) => p.slug === route.slug)
      : undefined;

  useEffect(() => {
    if (route.page === 'home') {
      document.title = 'TOY VAULT — Curated Toys, Die-Cast Models & Collectibles';
    } else if (route.page === 'shop') {
      document.title = 'Shop All — TOY VAULT';
    } else if (activeProduct) {
      document.title = `${activeProduct.name} — TOY VAULT`;
    }
  }, [route, activeProduct]);

  const navigateHome = useCallback(() => {
    setRoute({ page: 'home' });
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateShop = useCallback(
    (opts?: { cat?: CategorySlug; brand?: string; sort?: string }) => {
      const nextCat = opts?.cat ?? 'all';
      const nextBrands = opts?.brand ? [opts.brand] : [];
      const nextSort =
        opts?.sort === 'price-asc' ||
        opts?.sort === 'price-desc' ||
        opts?.sort === 'new' ||
        opts?.sort === 'popular'
          ? opts.sort
          : 'popular';
      setSelectedCategory(nextCat);
      setSelectedBrands(nextBrands);
      setSortBy(nextSort);
      setRoute({ page: 'shop' });
      syncShopHash(nextCat, nextBrands, nextSort);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [syncShopHash]
  );

  const navigateProduct = useCallback((product: Product) => {
    setRoute({ page: 'product', slug: product.slug });
    window.location.hash = `#/product/${encodeURIComponent(product.slug)}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleToggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  }, []);

  const handleCategoryChange = useCallback(
    (cat: CategorySlug) => {
      setSelectedCategory(cat);
      syncShopHash(cat, selectedBrands, sortBy);
    },
    [selectedBrands, sortBy, syncShopHash]
  );

  const handleToggleBrand = useCallback(
    (brand: string) => {
      setSelectedBrands((prev) => {
        const next = prev.includes(brand)
          ? prev.filter((b) => b !== brand)
          : [...prev, brand];
        syncShopHash(selectedCategory, next, sortBy);
        return next;
      });
    },
    [selectedCategory, sortBy, syncShopHash]
  );

  const handleSortChange = useCallback(
    (sort: SortOption) => {
      setSortBy(sort);
      syncShopHash(selectedCategory, selectedBrands, sort);
    },
    [selectedCategory, selectedBrands, syncShopHash]
  );

  const handleResetFilters = useCallback(() => {
    setSelectedCategory('all');
    setSelectedBrands([]);
    setSortBy('popular');
    setSearchQuery('');
    syncShopHash('all', [], 'popular');
  }, [syncShopHash]);

  const wishlistProducts = useMemo(
    () => products.filter((p) => wishlistIds.has(p.id)),
    [products, wishlistIds]
  );

  const activeNav: ActiveNavKey = useMemo(() => {
    if (route.page === 'home') return 'home';
    if (route.page === 'product' && activeProduct) {
      if (
        activeProduct.categories.includes('rc') ||
        activeProduct.categories.includes('rc-aviation')
      ) {
        return 'rc';
      }
      if (activeProduct.categories.includes('figures')) return 'figures';
      if (activeProduct.categories.includes('diecast')) return 'diecast';
      return 'collectibles';
    }
    if (sortBy === 'new' && selectedCategory === 'all') return 'new';
    if (selectedCategory === 'rc' || selectedCategory === 'rc-aviation') return 'rc';
    if (selectedCategory === 'diecast' || selectedCategory === 'hot-wheels') return 'diecast';
    if (selectedCategory === 'figures') return 'figures';
    if (selectedCategory === 'collectibles' || selectedCategory === 'garages') return 'collectibles';
    return 'shop';
  }, [route, activeProduct, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased flex flex-col">
      <Header
        products={products}
        activeNav={activeNav}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        wishlistCount={wishlistProducts.length}
        onNavigateHome={navigateHome}
        onNavigateShop={navigateShop}
        onNavigateProduct={navigateProduct}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      {loadError ? (
        <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-section">
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Unable to load product catalogue
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              {loadError}
            </p>
            <button
              type="button"
              onClick={() => setRetryCount((c) => c + 1)}
              className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors font-label text-label-lg cursor-pointer"
            >
              Retry
            </button>
          </div>
        </main>
      ) : !catalog ? (
        <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-section">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-md border border-light-outline-variant bg-light-surface-container-low overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-light-surface-container" />
                <div className="p-gutter-md flex flex-col gap-3">
                  <div className="h-3 w-20 bg-light-surface-container rounded" />
                  <div className="h-4 w-3/4 bg-light-surface-container rounded" />
                  <div className="h-4 w-1/3 bg-light-surface-container rounded" />
                </div>
              </div>
            ))}
          </div>
        </main>
      ) : (
        <>
          {route.page === 'home' && (
            <HomePage
              products={products}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onNavigateShop={navigateShop}
              onNavigateProduct={navigateProduct}
            />
          )}

          {route.page === 'shop' && (
            <ShopAllPage
              products={products}
              brands={brands}
              categoryCounts={categoryCounts}
              selectedCategory={selectedCategory}
              selectedBrands={selectedBrands}
              sortBy={sortBy}
              searchQuery={searchQuery}
              wishlistIds={wishlistIds}
              onCategoryChange={handleCategoryChange}
              onToggleBrand={handleToggleBrand}
              onSortChange={handleSortChange}
              onResetFilters={handleResetFilters}
              onToggleWishlist={handleToggleWishlist}
              onNavigateHome={navigateHome}
              onNavigateProduct={navigateProduct}
            />
          )}

          {route.page === 'product' && activeProduct && (
            <ProductDetailPage
              products={products}
              product={activeProduct}
              isWishlisted={wishlistIds.has(activeProduct.id)}
              onToggleWishlist={handleToggleWishlist}
              onNavigateHome={navigateHome}
              onNavigateShop={navigateShop}
              onNavigateProduct={navigateProduct}
            />
          )}

          {route.page === 'product' && !activeProduct && (
            <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-section">
              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                <h1 className="font-headline text-headline-lg text-light-on-surface">
                  Product not found
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  This collectible may have moved or been discontinued. Browse our full catalogue to see all available editions.
                </p>
                <button
                  type="button"
                  onClick={() => navigateShop({ cat: 'all' })}
                  className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors font-label text-label-lg cursor-pointer"
                >
                  Browse All Products
                </button>
              </div>
            </main>
          )}
        </>
      )}

      <Footer
        variant={route.page === 'home' ? 'full' : 'compact'}
        onOpenInfo={(id) => setInfoModalId(id)}
      />

      <AccountModal open={accountOpen} onClose={() => setAccountOpen(false)} />

      <WishlistDrawer
        open={wishlistOpen}
        items={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onSelectProduct={navigateProduct}
        onBrowseShop={() => navigateShop({ cat: 'all' })}
      />

      <InfoModal infoId={infoModalId} onClose={() => setInfoModalId(null)} />
    </div>
  );
}
