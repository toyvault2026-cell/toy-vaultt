import { useMemo, useState } from 'react';
import {
  CategorySlug,
  Product,
  SHOP_FILTER_CATEGORIES,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'new';

interface ShopAllPageProps {
  products: Product[];
  brands: { name: string; count: number; slug: string }[];
  categoryCounts: Record<CategorySlug, number>;
  selectedCategory: CategorySlug;
  selectedBrands: string[];
  sortBy: SortOption;
  searchQuery: string;
  wishlistIds: Set<string>;
  onCategoryChange: (cat: CategorySlug) => void;
  onToggleBrand: (brand: string) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onToggleWishlist: (productId: string) => void;
  onNavigateHome: () => void;
  onNavigateProduct: (product: Product) => void;
}

export function ShopAllPage({
  products,
  brands,
  categoryCounts,
  selectedCategory,
  selectedBrands,
  sortBy,
  searchQuery,
  wishlistIds,
  onCategoryChange,
  onToggleBrand,
  onSortChange,
  onResetFilters,
  onToggleWishlist,
  onNavigateHome,
  onNavigateProduct,
}: ShopAllPageProps) {
  const [showAllBrands, setShowAllBrands] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'all' && !p.categories.includes(selectedCategory)) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.subtitle.toLowerCase().includes(q) &&
        !p.categoryLabel.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'new') {
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity);
    } else {
      sorted.sort((a, b) => b.popularity - a.popularity);
    }
    return sorted;
  }, [products, selectedCategory, selectedBrands, sortBy, searchQuery]);

  const activeCategoryLabel =
    SHOP_FILTER_CATEGORIES.find((c) => c.slug === selectedCategory)?.label ?? 'Shop All';

  const visibleBrands = useMemo(() => {
    if (showAllBrands) return brands;
    const top = brands.slice(0, 8);
    // Always keep any currently selected brand visible even if collapsed
    const extras = brands.slice(8).filter((b) => selectedBrands.includes(b.name));
    return [...top, ...extras];
  }, [brands, showAllBrands, selectedBrands]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-section-sm">
      {/* Page Header & Sorting Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pb-gutter-lg border-b border-light-outline-variant mb-gutter-xl">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant mb-2"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-light-primary cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface">
              {selectedCategory === 'all' ? 'Shop All' : activeCategoryLabel}
            </span>
          </nav>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface">
            All Toys &amp; Collectibles
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}
          </span>
          <label className="flex items-center gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
              Sort by:
            </span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="rounded border border-light-outline-variant bg-light-surface py-2 pl-3 pr-8 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            >
              <option value="popular">Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="new">New Arrivals</option>
            </select>
          </label>
        </div>
      </div>

      {/* Filter Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-3 rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-lg">
          <div>
            <h2 className="font-title text-title-md text-light-on-surface mb-gutter-sm">
              Category
            </h2>
            <div className="flex flex-col gap-2">
              {SHOP_FILTER_CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.slug] ?? 0;
                return (
                  <label
                    key={cat.slug}
                    className="flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="radio"
                        name="cat"
                        value={cat.slug}
                        checked={selectedCategory === cat.slug}
                        onChange={() => onCategoryChange(cat.slug)}
                        className="accent-light-primary focus:ring-light-primary shrink-0"
                      />
                      <span className="font-body text-body-md text-light-on-surface truncate">
                        {cat.label}
                      </span>
                    </span>
                    <span className="font-mono text-label-sm text-light-outline tabular-nums shrink-0">
                      {count}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="border-t border-light-outline-variant pt-gutter-md">
            <h2 className="font-title text-title-md text-light-on-surface mb-gutter-sm">
              Brand
            </h2>
            <div className="flex flex-col gap-2">
              {visibleBrands.map((brand) => (
                <label
                  key={brand.slug}
                  className="flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      value={brand.name}
                      checked={selectedBrands.includes(brand.name)}
                      onChange={() => onToggleBrand(brand.name)}
                      className="rounded accent-light-primary focus:ring-light-primary shrink-0"
                    />
                    <span className="font-body text-body-md text-light-on-surface truncate">
                      {brand.name}
                    </span>
                  </span>
                  <span className="font-mono text-label-sm text-light-outline tabular-nums shrink-0">
                    {brand.count}
                  </span>
                </label>
              ))}
            </div>
            {brands.length > 8 && (
              <button
                type="button"
                onClick={() => setShowAllBrands((prev) => !prev)}
                className="mt-3 font-label text-label-md text-light-primary hover:underline cursor-pointer"
              >
                {showAllBrands ? 'Show fewer brands' : `Show all ${brands.length} brands`}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onResetFilters}
            className="w-full py-2 px-gutter-md rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary font-label text-label-md cursor-pointer transition-colors"
          >
            Reset All Filters
          </button>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <p className="font-headline text-headline-md text-light-on-surface">
                {selectedCategory === 'rc-aviation' && !searchQuery && selectedBrands.length === 0
                  ? 'No RC Jets & Helicopters currently in stock'
                  : 'No collectibles matched your filters'}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                {selectedCategory === 'rc-aviation' && !searchQuery && selectedBrands.length === 0
                  ? 'Browse our full RC Vehicles lineup or message us on WhatsApp to request upcoming aviation arrivals.'
                  : 'Try clearing one of your selected brands, switching departments, or resetting your search term.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                {selectedCategory === 'rc-aviation' && (
                  <button
                    type="button"
                    onClick={() => onCategoryChange('rc')}
                    className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors font-label text-label-lg cursor-pointer"
                  >
                    Browse RC Vehicles
                  </button>
                )}
                <button
                  type="button"
                  onClick={onResetFilters}
                  className={`px-gutter-lg py-2.5 rounded font-label text-label-lg cursor-pointer transition-colors ${
                    selectedCategory === 'rc-aviation'
                      ? 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary'
                      : 'bg-light-primary text-light-on-primary hover:bg-brand-red'
                  }`}
                >
                  Reset All Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.has(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelectProduct={onNavigateProduct}
                  showSubtitle={false}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
