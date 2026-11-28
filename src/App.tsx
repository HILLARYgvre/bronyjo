import { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { MenuItem } from './data/bronyjoData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PillarsSection } from './components/PillarsSection';
import { MenuCatalogSection } from './components/MenuCatalogSection';
import { ArticlesSection } from './components/ArticlesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationSection } from './components/LocationSection';
import { HamperReservationSection } from './components/HamperReservationSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { MobileBottomNav } from './components/MobileBottomNav';
import { useGsapScrollAnimations } from './hooks/useGsapScrollAnimations';

export type ThemeMode = 'light' | 'dark';

export default function App() {
  const { scrollToElement } = useGsapScrollAnimations();
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = window.localStorage.getItem('bronyjo-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showOrderBreakdown, setShowOrderBreakdown] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('bronyjo-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const triggerToast = (message: string) => {
    setToastText(message);
    window.setTimeout(() => {
      setToastText((prev) => (prev === message ? null : prev));
    }, 2200);
  };

  const handleAddToOrder = (item: MenuItem) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
    triggerToast(`${item.name} ditambahkan ke estimasi pesanan`);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[itemId] ?? 0) + delta;
      if (nextQty <= 0) {
        const updated = { ...prev };
        delete updated[itemId];
        return updated;
      }
      return {
        ...prev,
        [itemId]: nextQty,
      };
    });
  };

  const handleClearOrder = () => {
    setCart({});
    setShowOrderBreakdown(false);
    triggerToast('Keranjang estimasi pesanan dikosongkan');
  };

  const handleOpenOrderDrawer = () => {
    setShowOrderBreakdown(true);
    const dock = document.getElementById('order-estimator-dock');
    if (dock) {
      window.setTimeout(() => {
        scrollToElement(dock, -96);
      }, 40);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-surface text-on-surface pb-16 md:pb-0 transition-colors duration-200">
      <Header
        totalItems={totalItems}
        onOpenOrderDrawer={handleOpenOrderDrawer}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="w-full flex-1">
        <HeroSection />
        <PillarsSection />
        <MenuCatalogSection
          cart={cart}
          onAddToOrder={handleAddToOrder}
          onUpdateQty={handleUpdateQty}
          onClearOrder={handleClearOrder}
          showOrderBreakdown={showOrderBreakdown}
          onToggleOrderBreakdown={() => setShowOrderBreakdown((prev) => !prev)}
        />
        <ArticlesSection />
        <TestimonialsSection />
        <LocationSection />
        <HamperReservationSection />
      </main>

      <FinalCtaAndFooter />

      <MobileBottomNav
        totalItems={totalItems}
        onOpenOrderDrawer={handleOpenOrderDrawer}
      />

      {/* Subtle Add-to-Order Toast Notification */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-5 right-4 md:right-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-on-background text-surface text-xs sm:text-sm font-semibold shadow-xl border border-outline-variant/20"
        >
          <CheckCircle2 className="w-4 h-4 text-tertiary-fixed-dim dark:text-primary shrink-0" aria-hidden="true" />
          <span>{toastText}</span>
        </div>
      )}
    </div>
    </MotionConfig>
  );
}
