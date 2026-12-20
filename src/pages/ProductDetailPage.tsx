import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Truck,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CategorySlug,
  Product,
  STORE_CONTACT,
  buildWhatsAppOrderUrl,
  formatINR,
  getRelatedProducts,
} from '../data/catalog';
import { InstagramIcon, WhatsAppIcon } from '../components/Icons';
import { SmartImage } from '../components/SmartImage';

interface ProductDetailPageProps {
  products: Product[];
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onNavigateHome: () => void;
  onNavigateShop: (opts?: { cat?: CategorySlug }) => void;
  onNavigateProduct: (product: Product) => void;
}

export function ProductDetailPage({
  products,
  product,
  isWishlisted,
  onToggleWishlist,
  onNavigateHome,
  onNavigateShop,
  onNavigateProduct,
}: ProductDetailPageProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedVariantIdx(0);
    setQty(1);
    setZoomed(false);
  }, [product.id]);

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const hasMultipleVariants = product.variants.length > 1;
  const activePrice = activeVariant?.price ?? product.price;
  const activeComparePrice = activeVariant?.compareAtPrice ?? product.compareAtPrice;
  const activeStockLabel = activeVariant?.stockLabel ?? product.stock;
  const activeQtyAvailable = activeVariant?.inventoryQty ?? product.availableQty;
  const activeSku = activeVariant?.sku || product.sku;

  const galleryImages =
    product.gallery.length > 0
      ? product.gallery
      : [{ src: product.img, alt: product.imgAlt, position: 1 }];
  const activeImage = galleryImages[activeImageIdx] ?? galleryImages[0];
  const related = getRelatedProducts(products, product, 4);
  const primaryCat: CategorySlug = product.categories[0] ?? 'all';

  const stockTone =
    activeStockLabel === 'In Stock'
      ? 'text-success'
      : activeStockLabel === 'Low Stock'
      ? 'text-warning'
      : 'text-light-error';

  const stockCopy =
    activeStockLabel === 'In Stock'
      ? activeQtyAvailable > 0
        ? `In Stock — ${activeQtyAvailable} available`
        : 'In Stock — Ready to Ship'
      : activeStockLabel === 'Low Stock'
      ? `Low Stock — Only ${activeQtyAvailable} left`
      : 'Out of Stock — Enquire for Restock';

  function handleSelectVariant(index: number) {
    setSelectedVariantIdx(index);
    const chosen = product.variants[index];
    if (chosen?.image) {
      const matchIdx = galleryImages.findIndex((img) => img.src === chosen.image);
      if (matchIdx >= 0) {
        setActiveImageIdx(matchIdx);
        setZoomed(false);
      }
    }
  }

  function handlePrevImage(e: React.MouseEvent) {
    e.stopPropagation();
    setActiveImageIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    setZoomed(false);
  }

  function handleNextImage(e: React.MouseEvent) {
    e.stopPropagation();
    setActiveImageIdx((prev) => (prev + 1) % galleryImages.length);
    setZoomed(false);
  }

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-section-sm">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 font-label text-label-md text-light-on-surface-variant mb-gutter-xl"
      >
        <button
          type="button"
          onClick={onNavigateHome}
          className="hover:text-light-primary cursor-pointer"
        >
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigateShop({ cat: primaryCat })}
          className="hover:text-light-primary cursor-pointer"
        >
          {product.categoryLabel}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-light-on-surface">{product.name}</span>
      </nav>

      {/* Product Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Image Gallery with Zoom */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div
            onClick={() => setZoomed((z) => !z)}
            className={`relative aspect-[4/3] w-full rounded-lg border border-light-outline-variant bg-light-surface flex items-center justify-center p-3 sm:p-6 overflow-hidden ${
              zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
          >
            <SmartImage
              src={activeImage.src}
              alt={activeImage.alt}
              loading="eager"
              className={`w-full h-full object-contain object-center origin-center transition-transform duration-surface-enter ${
                zoomed ? 'scale-150' : 'scale-100'
              }`}
            />

            {galleryImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-light-surface/95 border border-light-outline-variant text-light-on-surface inline-flex items-center justify-center shadow-sm hover:border-light-primary hover:text-light-primary cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-light-surface/95 border border-light-outline-variant text-light-on-surface inline-flex items-center justify-center shadow-sm hover:border-light-primary hover:text-light-primary cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomed((z) => !z);
              }}
              aria-label={zoomed ? 'Reset image zoom' : 'Zoom product image'}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md shadow-sm cursor-pointer hover:border-light-primary transition-colors"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Reset Zoom</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Click to Zoom</span>
                </>
              )}
            </button>
          </div>

          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-gutter-md">
              {galleryImages.map((item, idx) => {
                const isSelected = idx === activeImageIdx;
                return (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveImageIdx(idx);
                      setZoomed(false);
                    }}
                    aria-label={`View gallery image ${idx + 1} of ${galleryImages.length}`}
                    aria-pressed={isSelected}
                    className={`aspect-[4/3] w-full rounded bg-light-surface p-1.5 flex items-center justify-center overflow-hidden cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-2 border-light-primary'
                        : 'border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <SmartImage
                      src={item.src}
                      alt={item.alt}
                      compact
                      className="w-full h-full object-contain object-center"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Product Purchase / Enquiry Panel */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-md text-light-primary uppercase">
              {product.subtitle}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant whitespace-nowrap">
              SKU: {activeSku}
            </span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              {product.name}
            </h1>
            <button
              type="button"
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={isWishlisted}
              onClick={() => onToggleWishlist(product.id)}
              className={`shrink-0 w-10 h-10 rounded-full border inline-flex items-center justify-center transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-light-primary text-light-primary bg-light-primary-container'
                  : 'border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary'
              }`}
            >
              <Heart
                className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {formatINR(activePrice)}
            </span>
            {activeComparePrice && (
              <span className="font-title text-title-lg text-light-outline line-through tabular-nums">
                {formatINR(activeComparePrice)}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-surface-container font-label text-label-md ${stockTone}`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{stockCopy}</span>
            </span>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {product.description}
          </p>

          {/* Variant Selector (shown when CSV product has multiple variants) */}
          {hasMultipleVariants && (
            <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                {activeVariant?.option1Name && activeVariant.option1Name !== 'Title'
                  ? activeVariant.option1Name
                  : 'Edition / Variant'}
              </span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant, idx) => {
                  const selected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => handleSelectVariant(idx)}
                      className={`px-3 py-1.5 rounded border font-label text-label-md cursor-pointer transition-colors ${
                        selected
                          ? 'border-light-primary bg-light-primary-container text-light-on-primary-container'
                          : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary'
                      }`}
                    >
                      {variant.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity & Action Buttons */}
          <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-lg text-light-on-surface">Quantity</span>
              <div className="inline-flex items-center rounded border border-light-outline-variant bg-light-surface">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  className="w-10 h-10 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer transition-colors"
                >
                  <Minus className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
                <span className="w-10 text-center font-title text-title-md tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() =>
                    setQty((prev) =>
                      activeQtyAvailable > 0 ? Math.min(activeQtyAvailable, prev + 1) : prev + 1
                    )
                  }
                  className="w-10 h-10 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer transition-colors"
                >
                  <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>
              {qty > 1 && (
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  Est. Total: {formatINR(activePrice * qty)}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
              <a
                href={buildWhatsAppOrderUrl(
                  product.name,
                  activePrice,
                  qty,
                  hasMultipleVariants ? activeVariant?.title : undefined
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-gutter-md rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors font-label text-label-lg whitespace-nowrap"
              >
                <WhatsAppIcon size={18} />
                <span>ENQUIRE ON WHATSAPP</span>
              </a>
              <a
                href={STORE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-gutter-md rounded border border-light-on-surface bg-light-inverse-surface text-light-inverse-on-surface hover:opacity-90 transition-opacity font-label text-label-lg whitespace-nowrap"
              >
                <InstagramIcon size={18} />
                <span>DM US ON INSTAGRAM</span>
              </a>
            </div>
          </div>

          {/* Delivery Information */}
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-2 text-light-on-surface">
              <Truck className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-title text-title-md">Delivery Information</span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Dispatched pan-India within 24 hours in collector-safe double-walled packaging. Free Express Delivery on orders over ₹2,499. 30-day hassle-free returns.
            </p>
          </div>

          {/* Specifications Table */}
          {product.specRows.length > 0 && (
            <div className="border-t border-light-outline-variant pt-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-sm">
                Product Specifications
              </h2>
              <dl className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
                {product.specRows.map((row) => (
                  <div key={row.label} className="py-2.5 flex justify-between gap-4">
                    <dt className="font-body text-body-md text-light-on-surface-variant shrink-0">
                      {row.label}
                    </dt>
                    <dd
                      className={`${
                        row.mono ? 'font-mono text-mono-md' : 'font-label text-label-lg'
                      } text-light-on-surface text-right`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Product Details / Highlights from CSV Description */}
          {product.descriptionHighlights.length > 0 && (
            <div className="border-t border-light-outline-variant pt-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-sm">
                Key Features &amp; Details
              </h2>
              <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                {product.descriptionHighlights.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-section pt-section-sm border-t border-light-outline-variant">
        <h2 className="font-headline text-headline-lg text-light-on-surface mb-gutter-xl">
          Related Collectibles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateProduct(item)}
              className="rounded-md border border-light-outline-variant bg-light-surface flex flex-col overflow-hidden hover:shadow-md transition-shadow text-left cursor-pointer group"
            >
              <div className="w-full aspect-[4/3] bg-light-surface border-b border-light-outline-variant/60 p-3 sm:p-4 flex items-center justify-center overflow-hidden shrink-0">
                <SmartImage
                  src={item.img}
                  alt={item.imgAlt}
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-surface-enter"
                />
              </div>
              <div className="p-gutter-md flex flex-col gap-1 flex-1">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {item.brand}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface line-clamp-2">
                  {item.name}
                </h3>
                <span className="font-title text-title-md text-light-on-surface tabular-nums mt-auto pt-1">
                  {formatINR(item.price)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
