import { STORE_CONTACT } from '../data/catalog';
import { InstagramIcon, WhatsAppIcon } from './Icons';

interface FooterProps {
  variant?: 'full' | 'compact';
  onOpenInfo: (id: string) => void;
}

export function Footer({ variant = 'full', onOpenInfo }: FooterProps) {
  return (
    <>
      <footer className="bg-light-surface-container border-t border-light-outline-variant mt-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section-sm">
          {variant === 'full' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-headline text-headline-md text-light-on-surface">
                    TOY VAULT
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    A curated online destination for fine die-cast automobiles, precision RC models, and timeless collectibles.
                  </p>
                  <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                    <a
                      href={STORE_CONTACT.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp Us at ${STORE_CONTACT.whatsappDisplay}`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors font-label text-label-md whitespace-nowrap"
                    >
                      <WhatsAppIcon size={16} />
                      <span>WhatsApp Us</span>
                    </a>
                    <a
                      href={STORE_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Us on Instagram ${STORE_CONTACT.instagramHandle}`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-light-inverse-surface text-light-inverse-on-surface hover:opacity-90 transition-opacity font-label text-label-md whitespace-nowrap"
                    >
                      <InstagramIcon size={16} />
                      <span>Follow {STORE_CONTACT.instagramHandle}</span>
                    </a>
                  </div>
                  <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {STORE_CONTACT.whatsappDisplay}
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs items-start">
                  <h3 className="font-title text-title-md text-light-on-surface mb-1">Company</h3>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('about')}
                    className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    About Toy Vault
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    Contact Us
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('faq')}
                    className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    Frequently Asked Questions
                  </button>
                </div>

                <div className="flex flex-col gap-gutter-xs items-start">
                  <h3 className="font-title text-title-md text-light-on-surface mb-1">
                    Customer Care
                  </h3>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('shipping')}
                    className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    Shipping Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('returns')}
                    className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    Return and Refund Policy
                  </button>
                  <a
                    href={`${STORE_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(
                      'Hi TOY VAULT, I would like to track my order.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                  >
                    Track Your Order
                  </a>
                </div>

                <div className="flex flex-col gap-gutter-xs items-start">
                  <h3 className="font-title text-title-md text-light-on-surface mb-1">Legal</h3>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('privacy')}
                    className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('terms')}
                    className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    Terms and Conditions
                  </button>
                </div>
              </div>

              <div className="border-t border-light-outline-variant mt-gutter-xl pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  © 2026 TOY VAULT India Pvt. Ltd. All rights reserved.
                </p>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  Direct Collector Concierge • Pan-India Dispatch
                </p>
              </div>
            </>
          ) : (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface-variant">
                © 2026 TOY VAULT India Pvt. Ltd. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={STORE_CONTACT.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp Us at ${STORE_CONTACT.whatsappDisplay}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-light-primary text-light-on-primary hover:bg-brand-red transition-colors font-label text-label-md whitespace-nowrap"
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={STORE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Us on Instagram ${STORE_CONTACT.instagramHandle}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-light-inverse-surface text-light-inverse-on-surface hover:opacity-90 transition-opacity font-label text-label-md whitespace-nowrap"
                >
                  <InstagramIcon size={16} />
                  <span>Follow {STORE_CONTACT.instagramHandle}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </footer>

      {/* Floating Contact Section */}
      <div
        aria-label="Direct Contact"
        className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2"
      >
        <a
          href={STORE_CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow Us on Instagram ${STORE_CONTACT.instagramHandle}`}
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant shadow-md hover:border-light-primary transition-colors font-label text-label-md whitespace-nowrap"
        >
          <InstagramIcon size={16} />
          <span>{STORE_CONTACT.instagramHandle}</span>
        </a>
        <a
          href={STORE_CONTACT.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp Us at ${STORE_CONTACT.whatsappDisplay}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary shadow-lg hover:bg-brand-red transition-colors font-label text-label-lg whitespace-nowrap"
        >
          <WhatsAppIcon size={18} />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </>
  );
}
