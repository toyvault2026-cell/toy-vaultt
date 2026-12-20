import { Heart } from 'lucide-react';
import {
  Product,
  STORE_CONTACT,
  buildWhatsAppOrderUrl,
  formatINR,
} from '../data/catalog';
import { InstagramIcon, WhatsAppIcon } from './Icons';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  showSubtitle?: boolean;
  showWishlistButton?: boolean;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  showSubtitle = true,
  showWishlistButton = true,
}: ProductCardProps) {
  const stockColor =
    product.stock === 'In Stock'
      ? 'text-success'
      : product.stock === 'Low Stock'
      ? 'text-warning'
      : 'text-light-error';

  return (
    <article className="h-full rounded-md border border-light-outline-variant bg-light-surface flex flex-col overflow-hidden group hover:shadow-md transition-shadow duration-state-change">
      <div className="relative aspect-[4/3] w-full bg-light-surface border-b border-light-outline-variant/60 overflow-hidden shrink-0">
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="flex items-center justify-center w-full h-full p-3 sm:p-4 cursor-pointer"
          aria-label={`View details for ${product.name}`}
        >
          <SmartImage
            src={product.img}
            alt={product.imgAlt}
            className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-surface-enter"
          />
        </button>

        {product.badge && (
          <span
            className={`absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full ${
              product.badge === 'Best Seller'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-inverse-surface text-light-inverse-on-surface'
            }`}
          >
            <span className="font-label text-label-md">{product.badge}</span>
          </span>
        )}

        {showWishlistButton && (
          <button
            type="button"
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            aria-pressed={isWishlisted}
            onClick={() => onToggleWishlist(product.id)}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-light-surface border border-light-outline-variant inline-flex items-center justify-center transition-colors cursor-pointer ${
              isWishlisted
                ? 'text-light-primary border-light-primary'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
        <span className="font-label text-label-md text-light-on-surface-variant truncate">
          {showSubtitle ? product.subtitle : product.brand}
        </span>
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="text-left hover:text-light-primary transition-colors cursor-pointer"
        >
          <h3 className="font-title text-title-md text-light-on-surface line-clamp-2">
            {product.name}
          </h3>
        </button>
        <div className="flex items-center justify-between gap-2 pt-gutter-xs mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="font-title text-title-md text-light-on-surface tabular-nums">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="font-body text-body-md text-light-outline line-through tabular-nums">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>
          <span className={`font-label text-label-md whitespace-nowrap ${stockColor}`}>
            {product.stock}
          </span>
        </div>
      </div>

      <footer className="px-gutter-md pb-gutter-md flex flex-col gap-2">
        <a
          href={buildWhatsAppOrderUrl(product.name, product.price)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-gutter-md rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors duration-state-change inline-flex items-center justify-center gap-2 font-label text-label-lg whitespace-nowrap"
        >
          <WhatsAppIcon size={15} />
          <span>ENQUIRE ON WHATSAPP</span>
        </a>
        <a
          href={STORE_CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-gutter-md rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change inline-flex items-center justify-center gap-2 font-label text-label-md whitespace-nowrap"
        >
          <InstagramIcon size={14} />
          <span>DM US ON INSTAGRAM</span>
        </a>
      </footer>
    </article>
  );
}
