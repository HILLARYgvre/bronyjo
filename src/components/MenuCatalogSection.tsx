import { useState, useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { InteractiveCard } from './InteractiveCard';
import {
  ShoppingCart,
  ShoppingBag,
  Send,
  RotateCcw,
  Plus,
  Minus,
  ChevronUp,
  ChevronDown,
  Copy,
  Check,
  PackageX,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MenuCategory,
  MenuItem,
  buildWhatsAppUrl,
  formatRupiah,
} from '../data/bronyjoData';
import { ResilientImage } from './ResilientImage';

export interface OrderCartItem {
  item: MenuItem;
  qty: number;
}

interface MenuCatalogSectionProps {
  menuItems: MenuItem[];
  cart: Record<string, number>;
  onAddToOrder: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearOrder: () => void;
  showOrderBreakdown: boolean;
  onToggleOrderBreakdown: () => void;
}

function getBadgeStyle(variant: MenuItem['badgeVariant']): string {
  switch (variant) {
    case 'primary':
      return 'bg-primary text-on-primary';
    case 'tertiary':
      return 'bg-tertiary-container text-on-tertiary-container';
    case 'secondary':
      return 'bg-secondary text-on-secondary';
    case 'neutral':
      return 'bg-surface-container-highest text-on-surface';
    case 'pink':
      return 'bg-primary-fixed-dim text-on-primary-fixed';
    case 'dark-gold':
      return 'bg-tertiary text-on-tertiary';
  }
}

export function MenuCatalogSection({
  menuItems,
  cart,
  onAddToOrder,
  onUpdateQty,
  onClearOrder,
  showOrderBreakdown,
  onToggleOrderBreakdown,
}: MenuCatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');
  const [copiedOrder, setCopiedOrder] = useState(false);
  const [hasFilteredOnce, setHasFilteredOnce] = useState(false);
  const isInitialCategoryRender = useRef(true);

  useEffect(() => {
    if (isInitialCategoryRender.current) {
      isInitialCategoryRender.current = false;
      return;
    }

    setHasFilteredOnce(true);

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => window.clearTimeout(timer);
  }, [selectedCategory]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [menuItems.length]);

  const filteredItems =
    selectedCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const cartEntries: OrderCartItem[] = menuItems
    .filter((item) => item.inStock && (cart[item.id] ?? 0) > 0)
    .map((item) => ({
      item,
      qty: cart[item.id],
    }));

  const totalCount = cartEntries.reduce((sum, entry) => sum + entry.qty, 0);
  const totalPrice = cartEntries.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );

  const buildOrderMessage = () => {
    if (cartEntries.length === 0) {
      return 'Halo Brony.Jo, saya ingin menanyakan ketersediaan menu fresh-baked hari ini.';
    }
    let msg = 'Halo BRONY.JO Manado, saya ingin memesan menu berikut:\n\n';
    for (const entry of cartEntries) {
      msg += `• ${entry.item.orderName} (x${entry.qty}) — ${formatRupiah(
        entry.item.price * entry.qty
      )}\n`;
    }
    msg += `\nTotal Perkiraan: ${formatRupiah(
      totalPrice
    )}\n\nMohon konfirmasi ketersediaan batch dan opsi pengiriman ke alamat saya. Terima kasih!`;
    return msg;
  };

  const whatsappOrderUrl = buildWhatsAppUrl(buildOrderMessage());

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <section
      id="katalog-menu"
      data-gsap-section
      className="w-full bg-surface py-12 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col space-y-10">
        {/* Section Title */}
        <div className="space-y-2 max-w-xl">
          <div className="overflow-hidden">
            <span
              data-gsap-line
              className="text-[13px] tracking-[0.14em] text-tertiary-ink font-bold uppercase block"
            >
              Koleksi Mahakarya Panggang
            </span>
          </div>
          <div className="overflow-hidden">
            <h2
              data-gsap-line
              className="font-serif text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px] tracking-[-0.01em] text-accent font-semibold [text-wrap:balance]"
            >
              Katalog Menu &amp; Pilihan Rasa
            </h2>
          </div>
          <div
            data-gsap-rule
            aria-hidden="true"
            className="h-px w-24 bg-gradient-to-r from-accent to-transparent"
          />
          <div className="overflow-hidden">
            <p
              data-gsap-line
              className="text-[14px] leading-[22px] text-on-surface-variant"
            >
              Dibuat harian dalam jumlah terbatas (small batches) untuk mempertahankan
              kelembutan dan aroma autentik.
            </p>
          </div>
        </div>

        {/* Filter Tabs Navigation */}
        <div
          role="tablist"
          aria-label="Filter kategori menu"
          className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            const countLabel =
              category.id === 'all' ? ` (${menuItems.length})` : '';
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setHasFilteredOnce(true);
                  setSelectedCategory(category.id);
                }}
                className={`px-5 py-2.5 rounded-full text-[13px] tracking-[0.04em] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface hover:bg-surface-container-high shadow-sm'
                }`}
              >
                {category.label}
                {countLabel}
              </button>
            );
          })}
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => {
            const qty = item.inStock ? (cart[item.id] ?? 0) : 0;
            const isOutOfStock = !item.inStock;
            return (
              <InteractiveCard
                key={`${selectedCategory}-${item.id}`}
                index={index}
                animateOnMount={hasFilteredOnce}
                className={`rounded-2xl bg-surface-container-lowest dark:border dark:border-outline-variant/30 p-4 shadow-sm transition-shadow duration-300 flex flex-col justify-between ${
                  isOutOfStock ? 'opacity-90' : 'hover:shadow-xl'
                }`}
              >
                <div>
                  {/* Image container */}
                  <div className="relative overflow-hidden rounded-xl aspect-[5/4] mb-3 bg-surface-container">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className={`w-full h-full object-cover transition-transform duration-500 ${
                        isOutOfStock
                          ? 'grayscale opacity-65'
                          : 'group-hover:scale-105'
                      }`}
                      fallbackLabel={item.name}
                    />
                    <div
                      className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] tracking-wider uppercase font-bold shadow ${
                        isOutOfStock
                          ? 'bg-error-container text-on-error-container'
                          : getBadgeStyle(item.badgeVariant)
                      }`}
                    >
                      {isOutOfStock ? 'Habis Stok' : item.badge}
                    </div>
                    {isOutOfStock && (
                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center pointer-events-none">
                        <span className="px-4 py-1.5 rounded-full bg-surface/95 text-error font-bold text-xs uppercase tracking-widest shadow-lg border border-error/30">
                          Stok Sedang Habis
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-surface/95 backdrop-blur-sm text-on-surface text-[11px] font-semibold border border-outline-variant/20">
                      {item.sizeLabel}
                    </div>
                  </div>

                  {/* Title & Copy */}
                  <h3 className="font-serif text-[22px] leading-[30px] text-on-surface font-semibold group-hover:text-accent transition-colors mb-1">
                    {item.name}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant line-clamp-2 mb-3">
                    {item.description}
                  </p>

                  {/* Clean ingredient tags */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] tracking-[0.06em] font-semibold text-secondary-ink mb-4">
                    {item.tags.map((tag, idx) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-outline-variant">
                            ·
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded bg-surface-container">
                          {tag}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price & Action Footer */}
                <div className="pt-3 border-t border-surface-container-high flex items-center justify-between mt-auto gap-3">
                  <div className="flex flex-col">
                    <span className="text-[11px] tracking-[0.12em] text-outline uppercase font-semibold">
                      Harga
                    </span>
                    <span className="text-[18px] leading-[26px] text-accent font-bold tabular-nums">
                      {formatRupiah(item.price)}
                    </span>
                  </div>

                  {isOutOfStock ? (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container text-on-surface-variant border border-outline-variant/40 text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-not-allowed opacity-75"
                    >
                      <PackageX className="w-4 h-4" aria-hidden="true" />
                      <span>Stok Habis</span>
                    </button>
                  ) : qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToOrder(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container-highest text-accent hover:bg-primary hover:text-on-primary text-[13px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                      <span>Tambah</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-1 rounded-xl bg-primary text-on-primary p-1 shadow-sm">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Kurangi ${item.name}`}
                        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-primary-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-2.5 text-sm font-bold tabular-nums min-w-[1.75rem] text-center">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Tambah ${item.name}`}
                        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-primary-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </InteractiveCard>
            );
          })}
        </div>

        {/* Interactive Order Estimator Dock */}
        <div
          id="order-estimator-dock"
          data-gsap-stagger
          className="rounded-2xl bg-surface-container-low p-5 lg:p-6 shadow-sm border border-outline-variant/25 flex flex-col space-y-4"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-[18px] leading-[26px] text-accent font-semibold">
                    Estimasi Pesanan Cepat
                  </h4>
                  {totalCount > 0 && (
                    <button
                      type="button"
                      onClick={onToggleOrderBreakdown}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-secondary-ink hover:text-accent transition-colors cursor-pointer"
                    >
                      <span>{showOrderBreakdown ? 'Tutup Rincian' : 'Lihat Rincian'}</span>
                      {showOrderBreakdown ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {totalCount === 0
                    ? 'Pilih menu di atas atau klik item untuk menghitung total pesanan Anda.'
                    : `${totalCount} item terpilih: ${cartEntries
                        .slice(0, 2)
                        .map((e) => `${e.item.name} (x${e.qty})`)
                        .join(', ')}${
                        cartEntries.length > 2
                          ? ` +${cartEntries.length - 2} varian lainnya`
                          : ''
                      }`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
              <div className="text-left lg:text-right">
                <span className="text-[11px] tracking-[0.12em] text-outline uppercase block font-semibold">
                  Total Perkiraan
                </span>
                <span className="font-serif text-[22px] leading-[30px] text-accent font-bold tabular-nums">
                  {formatRupiah(totalPrice)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container shadow-md transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Kirimkan via WhatsApp</span>
                </a>

                {totalCount > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={handleCopyOrder}
                      title="Salin daftar pesanan"
                      aria-label="Salin daftar pesanan"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-surface-container-high text-on-surface-variant hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {copiedOrder ? (
                        <Check className="w-4 h-4 text-accent" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onClearOrder}
                      title="Reset Keranjang"
                      aria-label="Reset Keranjang"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-surface-container-high text-on-surface-variant hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Expandable Itemized Order Breakdown */}
          {showOrderBreakdown && cartEntries.length > 0 && (
            <div className="pt-4 border-t border-outline-variant/30 space-y-2.5">
              {cartEntries.map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-2 px-3 rounded-xl bg-surface-container-lowest dark:border dark:border-outline-variant/25"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-on-surface">
                      {item.name}
                    </span>
                    <span className="text-xs text-on-surface-variant tabular-nums">
                      {formatRupiah(item.price)} × {qty}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="inline-flex items-center gap-1 rounded-lg bg-surface-container p-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Kurangi ${item.name}`}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-accent hover:bg-surface-container-high cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-xs font-bold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Tambah ${item.name}`}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-accent hover:bg-surface-container-high cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-accent tabular-nums min-w-[6rem] text-right">
                      {formatRupiah(item.price * qty)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
