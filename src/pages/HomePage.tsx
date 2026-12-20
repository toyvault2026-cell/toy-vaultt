import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Headphones,
  MessageSquare,
  Truck,
} from 'lucide-react';
import {
  CATEGORIES,
  CategorySlug,
  FEATURED_BRANDS,
  IMAGES,
  Product,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  products: Product[];
  wishlistIds: Set<string>;
  onToggleWishlist: (productId: string) => void;
  onNavigateShop: (opts?: { cat?: CategorySlug; brand?: string; sort?: string }) => void;
  onNavigateProduct: (product: Product) => void;
}

const TRUST_ITEMS = [
  {
    icon: BadgeCheck,
    title: 'Quality Products',
    body: '100% authentic, factory-sealed models inspected for collector-grade finish.',
  },
  {
    icon: MessageSquare,
    title: 'Direct WhatsApp Ordering',
    body: 'Instant stock confirmation, real-time photos, and personal order assistance via WhatsApp.',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    body: 'Double-boxed protective packaging with live pan-India tracked dispatch.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    body: 'Dedicated hobby specialists ready 7 days a week for sizing and parts advice.',
  },
];

export function HomePage({
  products,
  wishlistIds,
  onToggleWishlist,
  onNavigateShop,
  onNavigateProduct,
}: HomePageProps) {
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products
    .filter((p) => p.isNew && !p.isBestSeller)
    .slice(0, 4);

  return (
    <main className="flex-1">
      {/* Hero Banner */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md items-start">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
                Curated Collector &amp; Hobby Store
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Discover Your Next Favourite.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Explore the world of toys, collectibles and hobby experiences.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigateShop({ cat: 'all' })}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors duration-state-change font-label text-label-lg cursor-pointer whitespace-nowrap"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
                <a
                  href="#featured-collection"
                  className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change font-label text-label-lg whitespace-nowrap"
                >
                  View Editions
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface">
                <SmartImage
                  src={IMAGES.hero}
                  loading="eager"
                  alt="Classic red 1:18 die-cast supercar, remote-control rally car, and collector figure on a minimalist pedestal"
                  className="w-full aspect-[16/9] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section
        id="shop-by-category"
        className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-label text-label-md uppercase tracking-widest text-light-primary">
              Curated Departments
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface mt-1 tracking-wide">
              SHOP BY CATEGORY
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Precision-crafted models, RC machines, and collector displays across eight signature departments.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateShop({ cat: 'all' })}
            className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline shrink-0 cursor-pointer"
          >
            <span>View All Collections</span>
            <ChevronRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => onNavigateShop({ cat: category.slug })}
              className="group rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-sm flex flex-col gap-gutter-sm hover:border-light-primary hover:shadow-sm transition-all duration-state-change text-left cursor-pointer"
            >
              <div className="w-full aspect-square rounded bg-light-surface overflow-hidden">
                <SmartImage
                  src={category.img}
                  alt={category.alt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-surface-enter"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-1 pb-1 mt-auto w-full">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {category.title}
                </h3>
                <ArrowRight
                  className="w-4 h-4 text-light-primary shrink-0 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Best Sellers
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                Our most sought-after die-cast models, RC machines, and collector figures.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateShop({ cat: 'all', sort: 'popular' })}
              className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline cursor-pointer"
            >
              <span>Shop All Best Sellers</span>
              <ChevronRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.has(product.id)}
                onToggleWishlist={onToggleWishlist}
                onSelectProduct={onNavigateProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              New Arrivals
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Freshly unboxed releases from leading international hobby houses.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateShop({ cat: 'all', sort: 'new' })}
            className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline cursor-pointer"
          >
            <span>Explore New Releases</span>
            <ChevronRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.has(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onNavigateProduct}
            />
          ))}
        </div>
      </section>

      {/* Featured Brands */}
      <section className="border-t border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section-sm">
          <div className="text-center mb-gutter-xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Featured Brands
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Official retail partner for the world&apos;s finest die-cast and hobby makers.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md">
            {FEATURED_BRANDS.map((brand) => (
              <button
                key={brand.slug}
                type="button"
                onClick={() => onNavigateShop({ cat: 'all', brand: brand.name })}
                className="rounded-md border border-light-outline-variant bg-light-surface-container-low py-gutter-lg px-gutter-md flex items-center justify-center hover:border-light-primary transition-colors cursor-pointer"
              >
                <span className="font-headline text-title-md text-light-on-surface tracking-wide whitespace-nowrap">
                  {brand.display}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section
        id="featured-collection"
        className="bg-light-surface-container-low border-y border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section">
          <div className="rounded-lg border border-light-outline-variant bg-light-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 h-full">
              <SmartImage
                src={IMAGES.featuredVaultEdition}
                alt="Exclusive crimson 1:18 collector die-cast model in acrylic display case"
                className="w-full h-full aspect-[16/9] object-cover object-center"
              />
            </div>
            <div className="lg:col-span-5 p-gutter-xl flex flex-col gap-gutter-md items-start">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
                Featured Collection
              </span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                The Vault Heritage Editions
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Numbered collector runs, museum-grade acrylic display cases, and certificate-backed die-cast masterpieces curated for serious enthusiasts.
              </p>
              <button
                type="button"
                onClick={() => onNavigateShop({ cat: 'garages' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors duration-state-change font-label text-label-lg cursor-pointer whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Shop With Us? */}
      <section className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section">
        <div className="text-center mb-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            Why Shop With Us?
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {TRUST_ITEMS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <div className="w-10 h-10 rounded-full bg-light-primary-container text-light-primary inline-flex items-center justify-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">{title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
