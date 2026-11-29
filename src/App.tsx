import { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { FirebaseError } from 'firebase/app';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User,
} from 'firebase/auth';
import { CheckCircle2 } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from './data/bronyjoData';
import {
  auth,
  createGoogleProvider,
  isAuthorizedAdminUser,
  REGISTERED_ADMIN_EMAIL,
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
    const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
    return cleanPath === '/admin' ? 'admin' : 'storefront';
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
  const [menuSyncError, setMenuSyncError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authSigningIn, setAuthSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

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
      const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
      const nextPage: PageView =
        cleanPath === '/admin' ? 'admin' : 'storefront';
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

  const formatGoogleAuthError = (
    err: unknown
  ): { code: string | null; message: string } => {
    const code =
      err instanceof FirebaseError
        ? err.code
        : typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : null;
    const host = typeof window !== 'undefined' ? window.location.hostname : '';

    switch (code) {
      case 'auth/unauthorized-domain':
        return {
          code,
          message: `Domain "${host}" belum didaftarkan di Firebase Console → Authentication → Settings → Authorized domains.`,
        };
      case 'auth/popup-blocked':
        return {
          code,
          message:
            'Pop-up login Google diblokir browser. Gunakan tombol login halaman penuh di bawah.',
        };
      case 'auth/popup-closed-by-user':
        return {
          code,
          message: 'Jendela login Google ditutup sebelum proses masuk selesai.',
        };
      case 'auth/cancelled-popup-request':
        return {
          code,
          message:
            'Permintaan login dibatalkan karena ada jendela login lain yang masih terbuka.',
        };
      case 'auth/operation-not-allowed':
        return {
          code,
          message:
            'Login Google belum diaktifkan di Firebase Console → Authentication → Sign-in method.',
        };
      case 'auth/network-request-failed':
        return {
          code,
          message:
            'Gagal terhubung ke layanan Google. Periksa koneksi internet Anda.',
        };
      default: {
        const rawMsg = err instanceof Error ? err.message : String(err);
        return {
          code,
          message: code
            ? `Gagal masuk dengan Google (${code}).`
            : `Gagal masuk dengan Google: ${rawMsg}`,
        };
      }
    }
  };

  useEffect(() => {
    let active = true;

    void getRedirectResult(auth)
      .then(async (result) => {
        if (!active || !result?.user) return;
        setAuthError(null);
        if (isAuthorizedAdminUser(result.user)) {
          triggerToast('Login admin Google berhasil.');
          try {
            await ensureInitialMenuSeeded(result.user);
          } catch (seedErr) {
            console.error('Initial menu seed error after redirect:', seedErr);
          }
        } else {
          const email = result.user.email || 'akun ini';
          setAuthError(
            `Akses ditolak: ${email} tidak diizinkan sebagai admin BRONY.JO.`
          );
        }
      })
      .catch((err) => {
        if (!active) return;
        console.error('Google Redirect Sign-In failed:', err);
        const formatted = formatGoogleAuthError(err);
        setAuthError(formatted.message);
      });

    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      if (!active) return;
      setUser(currentUser);
      setAuthLoading(false);
      if (currentUser && isAuthorizedAdminUser(currentUser)) {
        setAuthError(null);
        try {
          await ensureInitialMenuSeeded(currentUser);
        } catch (err) {
          console.error('Seed check error:', err);
        }
      }
    });

    return () => {
      active = false;
      unsubscribeAuth();
    };
  }, []);

  useEffect(() => {
    const unsubscribeMenu = subscribeToMenuItems(
      (items, fromDb) => {
        setMenuItems(items);
        setIsDatabaseSynced(fromDb);
        setMenuSyncError(null);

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
        setMenuSyncError(error.message);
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
    }, 2600);
  };

  const validateTypedEmailHint = (emailHint?: string): string | null => {
    const trimmed = emailHint?.trim().toLowerCase() || '';
    if (!trimmed) return '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setAuthError('Format alamat email Google tidak valid.');
      return null;
    }
    if (trimmed === 'cyhguin@gmai.com') {
      const msg =
        'Penulisan domain kurang huruf "l": gunakan "cyhguin@gmail.com".';
      setAuthError(msg);
      triggerToast(msg);
      return null;
    }
    if (trimmed !== REGISTERED_ADMIN_EMAIL) {
      const msg = `Akses ditolak: email "${trimmed}" bukan akun admin yang diizinkan.`;
      setAuthError(msg);
      triggerToast(msg);
      return null;
    }
    return trimmed;
  };

  const handleSignInGoogle = async (emailHint?: string) => {
    setAuthError(null);
    const validatedHint = validateTypedEmailHint(emailHint);
    if (validatedHint === null) return;

    setAuthSigningIn(true);
    const provider = createGoogleProvider(validatedHint || undefined);

    try {
      const result = await signInWithPopup(auth, provider);
      if (isAuthorizedAdminUser(result.user)) {
        triggerToast('Login admin Google berhasil.');
        try {
          await ensureInitialMenuSeeded(result.user);
        } catch (seedErr) {
          console.error('Initial menu seed error after sign-in:', seedErr);
        }
      } else {
        const email = result.user.email || 'akun ini';
        const msg = `Akses ditolak: ${email} bukan admin terdaftar.`;
        setAuthError(msg);
        triggerToast(msg);
      }
    } catch (err) {
      console.error('Google Sign-In failed:', err);
      const formatted = formatGoogleAuthError(err);
      if (formatted.code === 'auth/popup-blocked') {
        try {
          await signInWithRedirect(auth, provider);
          return;
        } catch (redirectErr) {
          const redirectFormatted = formatGoogleAuthError(redirectErr);
          setAuthError(redirectFormatted.message);
          triggerToast(redirectFormatted.message);
          return;
        }
      }
      setAuthError(formatted.message);
      triggerToast(formatted.message);
    } finally {
      setAuthSigningIn(false);
    }
  };

  const handleSignInGoogleRedirect = async (emailHint?: string) => {
    setAuthError(null);
    const validatedHint = validateTypedEmailHint(emailHint);
    if (validatedHint === null) return;

    setAuthSigningIn(true);
    const provider = createGoogleProvider(validatedHint || undefined);
    try {
      await signInWithRedirect(auth, provider);
    } catch (err) {
      console.error('Google Redirect Sign-In failed:', err);
      const formatted = formatGoogleAuthError(err);
      setAuthError(formatted.message);
      triggerToast(formatted.message);
      setAuthSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setAuthError(null);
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
            authSigningIn={authSigningIn}
            authError={authError}
            isAuthorizedAdmin={isAdminSignedIn}
            menuItems={menuItems}
            isDatabaseSynced={isDatabaseSynced}
            menuSyncError={menuSyncError}
            onSignInGoogle={handleSignInGoogle}
            onSignInGoogleRedirect={handleSignInGoogleRedirect}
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
