import { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import {
  INFO_MODALS,
  Product,
  STORE_CONTACT,
  buildWhatsAppOrderUrl,
  formatINR,
} from '../data/catalog';
import { WhatsAppIcon } from './Icons';
import { SmartImage } from './SmartImage';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function AccountModal({ open, onClose }: AccountModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-inverse-surface/40"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-light-surface border border-light-outline-variant p-gutter-xl shadow-xl flex flex-col gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 id="account-modal-title" className="font-headline text-headline-md text-light-on-surface">
            My Account &amp; Orders
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account dialog"
            className="w-8 h-8 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant">
          Signed in as <strong className="text-light-on-surface">Aarav Sharma</strong> (Collector Tier).
        </p>

        <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
              Order #TV-2026-8419
            </span>
            <span className="font-label text-label-md text-success">In Transit</span>
          </div>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Estimated delivery: Tomorrow by 6:00 PM
          </span>
        </div>

        <a
          href={`${STORE_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(
            'Hi TOY VAULT, I would like an update on my order #TV-2026-8419.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-gutter-md rounded bg-light-primary text-light-on-primary text-center hover:bg-brand-red transition-colors font-label text-label-lg"
        >
          Track Order on WhatsApp
        </a>
      </div>
    </div>
  );
}

interface WishlistDrawerProps {
  open: boolean;
  items: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onBrowseShop: () => void;
}

export function WishlistDrawer({
  open,
  items,
  onClose,
  onRemove,
  onSelectProduct,
  onBrowseShop,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-light-inverse-surface/40"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-light-surface border-l border-light-outline-variant shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between">
          <div>
            <h2 id="wishlist-drawer-title" className="font-headline text-headline-md text-light-on-surface">
              Saved Wishlist
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
              {items.length} item{items.length === 1 ? '' : 's'} saved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-gutter-md py-12">
              <p className="font-title text-title-lg text-light-on-surface">
                Your wishlist is empty
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                Tap the heart icon on any model or collectible to save it here for later.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors font-label text-label-lg cursor-pointer"
              >
                Explore Catalog
              </button>
            </div>
          ) : (
            <ul className="flex flex-col divide-y divide-light-outline-variant">
              {items.map((item) => (
                <li key={item.id} className="py-gutter-md first:pt-0 flex gap-gutter-md items-start">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(item);
                    }}
                    className="w-20 aspect-[4/3] rounded border border-light-outline-variant/60 bg-light-surface p-1.5 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer"
                  >
                    <SmartImage
                      src={item.img}
                      alt={item.imgAlt}
                      compact
                      className="w-full h-full object-contain object-center"
                    />
                  </button>
                  <div className="min-w-0 flex-1 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {item.brand}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(item);
                      }}
                      className="font-title text-title-md text-light-on-surface text-left hover:text-light-primary truncate cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {formatINR(item.price)}
                    </span>
                    <div className="flex items-center gap-3 pt-1">
                      <a
                        href={buildWhatsAppOrderUrl(item.name, item.price)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline"
                      >
                        <WhatsAppIcon size={13} />
                        <span>Enquire</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-error cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

interface InfoModalProps {
  infoId: string | null;
  onClose: () => void;
}

export function InfoModal({ infoId, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!infoId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [infoId, onClose]);

  if (!infoId) return null;
  const content = INFO_MODALS[infoId];
  if (!content) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-inverse-surface/40"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg bg-light-surface border border-light-outline-variant p-gutter-xl shadow-xl flex flex-col gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="info-modal-title" className="font-headline text-headline-md text-light-on-surface">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${content.title}`}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {content.paragraphs.map((p, idx) => (
            <p key={idx} className="font-body text-body-md text-light-on-surface-variant">
              {p}
            </p>
          ))}
          {content.bullets && (
            <ul className="list-disc pl-5 flex flex-col gap-1 font-body text-body-md text-light-on-surface">
              {content.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <a
            href={STORE_CONTACT.whatsappBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors font-label text-label-md"
          >
            <WhatsAppIcon size={14} />
            <span>Chat on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-2 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors font-label text-label-md cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
