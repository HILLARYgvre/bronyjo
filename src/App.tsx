import { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { CheckCircle2 } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from './data/bronyjoData';
import {
  auth,
  googleProvider,
  isAuthorizedAdminUser,
} from './firebase';
import {
  ensureInitialMenuSeeded,
  subscribeToMenuItems,
} from './services/menuService';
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
import { AdminPage } from './components/AdminPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useGsapScrollAnimations } from './hooks/useGsapScrollAnimations';

export type ThemeMode = 'light' | 'dark';
export type PageView = 'storefront' | 'admin';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(() => {
    if (typeof window === 'undefined') return 'storefront';
    return window.location.pathname === '/admin' ? 'admin' : 'storefront';
  });

  const { scrollToElement } = useGsapScrollAnimations(
    currentPage === 'storefront'
  );

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = window.localStorage.getItem('bronyjo-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [isDatabaseSynced, setIsDatabaseSynced] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [cart, setCart] = useState<Record<string, number>>({});
  const [showOrderBreakdown, setShowOrderBreakdown] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const isAdminSignedIn = isAuthorizedAdminUser(user);

  const navigateToPage = (target: PageView) => {
    setCurrentPage(target);
    if (typeof window !== 'undefined') {
      const targetPath = target === 'admin' ? '/admin' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page: target }, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      const nextPage: PageView =
        window.location.pathname === '/admin' ? 'admin' : 'storefront';
      setCurrentPage(nextPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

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

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);

      if (isAuthorizedAdminUser(currentUser) && currentUser) {
        try {
          await ensureInitialMenuSeeded(currentUser);
        } catch (err) {
          console.error('Seed check error:', err);
        }
      }
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    const unsubscribeMenu = subscribeToMenuItems(
      (items, fromDb) => {
        setMenuItems(items);
        setIsDatabaseSynced(fromDb);

        // Automatically remove items from cart if admin marks them out of stock
        setCart((prev) => {
          let changed = false;
          const next: Record<string, number> = {};
          for (const [id, qty] of Object.entries(prev)) {
            const matched = items.find((m) => m.id === id);
            if (matched && matched.inStock) {
              next[id] = qty;
            } else {
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      (error) => {
        console.error('Menu subscription error:', error.message);
      }
    );

    return () => unsubscribeMenu();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const triggerToast = (message: string) => {
    setToastText(message);
    window.setTimeout(() => {
      setToastText((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const handleSignInGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (isAuthorizedAdminUser(result.user)) {
        await ensureInitialMenuSeeded(result.user);
        triggerToast('Verifikasi Gmail admin berhasil.');
      }
    } catch (err) {
      console.error('Google Sign-In failed:', err);
      triggerToast('Gagal masuk dengan akun Google. Silakan coba lagi.');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      triggerToast('Anda telah keluar dari sesi admin.');
    } catch (err) {
      console.error('Sign out failed:', err);
    }
  };

  const totalItems = menuItems.reduce(
    (sum, item) => sum + (item.inStock ? (cart[item.id] ?? 0) : 0),
    0
  );

  const handleAddToOrder = (item: MenuItem) => {
    if (!item.inStock) {
      triggerToast(`${item.name} sedang habis stok`);
      return;
    }
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
    triggerToast(`${item.name} ditambahkan ke estimasi pesanan`);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    const targetItem = menuItems.find((m) => m.id === itemId);
    if (delta > 0 && targetItem && !targetItem.inStock) {
      triggerToast(`${targetItem.name} sedang habis stok`);
      return;
    }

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
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        {currentPage === 'admin' ? (
          <AdminPage
            onBackToStore={() => navigateToPage('storefront')}
            user={user}
            authLoading={authLoading}
            isAuthorizedAdmin={isAdminSignedIn}
            menuItems={menuItems}
            isDatabaseSynced={isDatabaseSynced}
            onSignInGoogle={handleSignInGoogle}
            onSignOut={handleSignOut}
            onNotify={triggerToast}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        ) : (
          <div className="min-h-screen flex flex-col bg-surface text-on-surface pb-16 md:pb-0 transition-colors duration-200">
            <Header
              totalItems={totalItems}
              onOpenOrderDrawer={handleOpenOrderDrawer}
              theme={theme}
              onToggleTheme={toggleTheme}
              onOpenAdminModal={() => navigateToPage('admin')}
              isAdminSignedIn={isAdminSignedIn}
            />

            <main className="w-full flex-1">
              <HeroSection />
              <PillarsSection />
              <MenuCatalogSection
                menuItems={menuItems}
                cart={cart}
                onAddToOrder={handleAddToOrder}
                onUpdateQty={handleUpdateQty}
                onClearOrder={handleClearOrder}
                showOrderBreakdown={showOrderBreakdown}
                onToggleOrderBreakdown={() =>
                  setShowOrderBreakdown((prev) => !prev)
                }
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
          </div>
        )}

        {/* Subtle Toast Notification */}
        {toastText && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 md:bottom-5 right-4 md:right-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-on-background text-surface text-xs sm:text-sm font-semibold shadow-xl border border-outline-variant/20"
          >
            <CheckCircle2
              className="w-4 h-4 text-tertiary-fixed-dim dark:text-primary shrink-0"
              aria-hidden="true"
            />
            <span>{toastText}</span>
          </div>
        )}
      </MotionConfig>
    </ErrorBoundary>
  );
}
