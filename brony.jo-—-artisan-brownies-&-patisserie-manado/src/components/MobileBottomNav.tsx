import { useEffect, useState } from 'react';
import { Home, CakeSlice, Gift, MapPin, ShoppingBag, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/bronyjoData';

interface MobileBottomNavProps {
  totalItems: number;
  onOpenOrderDrawer: () => void;
}

type SectionKey = 'top' | 'katalog-menu' | 'reservasi-hampers' | 'lokasi-butik';

const NAV_ITEMS: {
  id: SectionKey;
  label: string;
  href: string;
  icon: typeof Home;
}[] = [
  { id: 'top', label: 'Beranda', href: '#top', icon: Home },
  { id: 'katalog-menu', label: 'Menu', href: '#katalog-menu', icon: CakeSlice },
  { id: 'reservasi-hampers', label: 'Hamper', href: '#reservasi-hampers', icon: Gift },
  { id: 'lokasi-butik', label: 'Lokasi', href: '#lokasi-butik', icon: MapPin },
];

export function MobileBottomNav({
  totalItems,
  onOpenOrderDrawer,
}: MobileBottomNavProps) {
  const [activeSection, setActiveSection] = useState<SectionKey>('top');

  useEffect(() => {
    const sectionIds: SectionKey[] = [
      'top',
      'katalog-menu',
      'lokasi-butik',
      'reservasi-hampers',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionKey);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const waUrl = buildWhatsAppUrl(
    'Halo Brony.Jo, saya ingin memesan fresh baked treats'
  );

  return (
    <nav
      aria-label="Navigasi cepat seluler"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-outline-variant/40 shadow-[0_-4px_20px_rgba(58,30,20,0.08)]"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1.5">
        {NAV_ITEMS.map((item) => {
          const IconComp = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveSection(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] py-1 px-1 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isActive
                  ? 'text-accent font-bold'
                  : 'text-on-surface-variant hover:text-accent font-medium'
              }`}
            >
              <div
                className={`px-2.5 py-0.5 rounded-full transition-colors ${
                  isActive
                    ? 'bg-primary-fixed/80 dark:bg-primary-fixed/20'
                    : 'bg-transparent'
                }`}
              >
                <IconComp className="w-[18px] h-[18px]" aria-hidden="true" />
              </div>
              <span className="text-[11px] leading-tight whitespace-nowrap">
                {item.label}
              </span>
            </a>
          );
        })}

        {totalItems > 0 ? (
          <button
            type="button"
            onClick={onOpenOrderDrawer}
            aria-label={`Lihat estimasi pesanan (${totalItems} item)`}
            className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] py-1 px-1 rounded-xl text-accent font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="relative px-2.5 py-0.5 rounded-full bg-primary text-on-primary shadow-sm">
              <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                {totalItems}
              </span>
            </div>
            <span className="text-[11px] leading-tight whitespace-nowrap">
              Pesanan
            </span>
          </button>
        ) : (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] py-1 px-1 rounded-xl text-accent font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="px-2.5 py-0.5 rounded-full bg-primary text-on-primary shadow-sm">
              <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
            </div>
            <span className="text-[11px] leading-tight whitespace-nowrap">
              WhatsApp
            </span>
          </a>
        )}
      </div>
    </nav>
  );
}
