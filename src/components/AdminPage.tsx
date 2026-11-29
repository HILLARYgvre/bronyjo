import { useState, FormEvent, ChangeEvent } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowLeft,
  ShieldCheck,
  ShieldAlert,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  PackageX,
  PackageCheck,
  Loader2,
  Save,
  RefreshCw,
  Sun,
  Moon,
  Store,
  ImagePlus,
  X,
  Mail,
} from 'lucide-react';
import {
  MenuCategory,
  MenuItem,
  STORE_INFO,
  formatRupiah,
} from '../data/bronyjoData';
import {
  MenuItemFormInput,
  createMenuItem,
  deleteMenuItem,
  ensureInitialMenuSeeded,
  toggleMenuItemStock,
  updateMenuItemDetails,
} from '../services/menuService';
import {
  compressMenuImage,
  formatFileSize,
} from '../utils/imageCompressor';
import { ResilientImage } from './ResilientImage';
import type { ThemeMode } from '../App';

interface AdminPageProps {
  onBackToStore: () => void;
  user: User | null;
  authLoading: boolean;
  authSigningIn?: boolean;
  authError?: string | null;
  isAuthorizedAdmin: boolean;
  menuItems: MenuItem[];
  isDatabaseSynced: boolean;
  menuSyncError?: string | null;
  onSignInGoogle: (emailHint?: string) => Promise<void>;
  onSignInGoogleRedirect?: (emailHint?: string) => Promise<void>;
  onSignOut: () => Promise<void>;
  onNotify: (message: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

function formatAdminActionError(err: unknown, fallback: string): string {
  const raw = err instanceof Error ? err.message : typeof err === 'string' ? err : '';
  if (!raw) return fallback;

  let detail = raw;
  try {
    const parsed = JSON.parse(raw) as { error?: string };
    if (typeof parsed?.error === 'string' && parsed.error) {
      detail = parsed.error;
    }
  } catch {
    // Not a JSON string
  }

  const lower = detail.toLowerCase();
  if (lower.includes('missing or insufficient permissions') || lower.includes('permission-denied')) {
    return 'Izin database ditolak. Pastikan Anda masuk dengan akun Google admin (cyhguin@gmail.com) yang terverifikasi dan aturan Firestore sudah aktif.';
  }
  if (lower.includes('quota exceeded')) {
    return 'Kuota baca/tulis gratis Firestore hari ini telah tercapai. Silakan coba lagi besok.';
  }
  if (lower.includes('client is offline') || lower.includes('network') || lower.includes('unavailable')) {
    return 'Koneksi ke database Firestore terputus. Periksa koneksi internet Anda lalu muat ulang halaman.';
  }
  return detail;
}

const CATEGORY_OPTIONS: { value: Exclude<MenuCategory, 'all'>; label: string }[] = [
  { value: 'brownies', label: 'Fudgy Brownies' },
  { value: 'cookies', label: 'Soft Cookies' },
  { value: 'cheesecake', label: 'Burnt Cheesecake' },
  { value: 'hampers', label: 'Gift Box & Hampers' },
];

const BADGE_VARIANT_OPTIONS: {
  value: MenuItem['badgeVariant'];
  label: string;
}[] = [
  { value: 'primary', label: 'Terracotta (Utama)' },
  { value: 'tertiary', label: 'Emas / Karamel' },
  { value: 'secondary', label: 'Cokelat Hangat' },
  { value: 'neutral', label: 'Netral' },
  { value: 'pink', label: 'Rose Pink' },
  { value: 'dark-gold', label: 'Kuning Tua' },
];

interface EditorFormState {
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  price: string;
  sizeLabel: string;
  badge: string;
  badgeVariant: MenuItem['badgeVariant'];
  description: string;
  tagsText: string;
  imageUrl: string;
  inStock: boolean;
}

const EMPTY_FORM: EditorFormState = {
  name: '',
  category: 'brownies',
  price: '85000',
  sizeLabel: 'Ukuran: 20x10 cm',
  badge: 'Menu Baru',
  badgeVariant: 'primary',
  description: '',
  tagsText: 'Pure Butter, Fresh Oven',
  imageUrl: '',
  inStock: true,
};

function itemToFormState(item: MenuItem): EditorFormState {
  return {
    name: item.name,
    category: item.category,
    price: String(item.price),
    sizeLabel: item.sizeLabel,
    badge: item.badge,
    badgeVariant: item.badgeVariant,
    description: item.description,
    tagsText: item.tags.join(', '),
    imageUrl: item.imageUrl,
    inStock: item.inStock,
  };
}

function formStateToInput(form: EditorFormState): MenuItemFormInput {
  const tags = form.tagsText
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 5);

  return {
    name: form.name,
    orderName: form.name,
    category: form.category,
    price: Number(form.price),
    sizeLabel: form.sizeLabel,
    badge: form.badge,
    badgeVariant: form.badgeVariant,
    description: form.description,
    tags,
    imageUrl: form.imageUrl,
    imageAlt: form.name,
    inStock: form.inStock,
  };
}

interface PhotoUploadFieldProps {
  imageUrl: string;
  previewLabel: string;
  onChangeImageUrl: (nextUrl: string) => void;
}

function PhotoUploadField({
  imageUrl,
  previewLabel,
  onChangeImageUrl,
}: PhotoUploadFieldProps) {
  const [compressing, setCompressing] = useState(false);
  const [compressionNote, setCompressionNote] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setCompressing(true);
    setUploadError(null);
    setCompressionNote(null);

    try {
      const result = await compressMenuImage(file);
      onChangeImageUrl(result.dataUrl);
      setCompressionNote(
        `Dikompres ringan: ${formatFileSize(result.originalBytes)} → ${formatFileSize(
          result.compressedBytes
        )} (${result.width}×${result.height} px)`
      );
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Gagal memproses foto.'
      );
    } finally {
      setCompressing(false);
    }
  };

  const isUploadedDataUrl = imageUrl.startsWith('data:image/');

  return (
    <div className="space-y-2.5 p-3.5 rounded-xl bg-surface-container border border-outline-variant/40">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
        <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-surface border border-outline-variant/30">
          <ResilientImage
            src={imageUrl}
            alt={previewLabel || 'Pratinjau foto menu'}
            className="w-full h-full object-cover"
            fallbackLabel={previewLabel || 'Foto'}
          />
        </div>

        <div className="flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-semibold cursor-pointer transition-colors shadow-xs">
              {compressing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{compressing ? 'Mengompres foto...' : 'Pilih / Unggah Foto'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                disabled={compressing}
                className="sr-only"
              />
            </label>

            {imageUrl && (
              <button
                type="button"
                onClick={() => {
                  onChangeImageUrl('');
                  setCompressionNote(null);
                  setUploadError(null);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-surface-container-highest text-on-surface-variant hover:text-error text-xs font-semibold cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hapus Foto</span>
              </button>
            )}
          </div>

          <p className="text-[11px] text-on-surface-variant">
            JPG, PNG, atau WebP — otomatis diperkecil &amp; dikompres agar ringan di website.
          </p>

          {compressionNote && (
            <p className="text-[11px] font-semibold text-accent">
              {compressionNote}
            </p>
          )}

          {uploadError && (
            <p className="text-[11px] font-semibold text-error" role="alert">
              {uploadError}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[11px] font-medium text-on-surface-variant block">
          Atau tempel tautan foto (opsional, https://...)
        </label>
        <input
          type="url"
          maxLength={1000}
          value={isUploadedDataUrl ? '' : imageUrl}
          onChange={(e) => {
            setCompressionNote(null);
            setUploadError(null);
            onChangeImageUrl(e.target.value);
          }}
          placeholder={
            isUploadedDataUrl
              ? 'Foto unggahan terkompresi sudah terpasang (tempel URL jika ingin mengganti)'
              : 'https://...'
          }
          className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant/60 text-on-surface text-xs focus:outline-none focus:border-primary"
        />
      </div>
    </div>
  );
}

export function AdminPage({
  onBackToStore,
  user,
  authLoading,
  authSigningIn = false,
  authError = null,
  isAuthorizedAdmin,
  menuItems,
  isDatabaseSynced,
  menuSyncError = null,
  onSignInGoogle,
  onSignInGoogleRedirect,
  onSignOut,
  onNotify,
  theme,
  onToggleTheme,
}: AdminPageProps) {
  const [googleEmailInput, setGoogleEmailInput] = useState('');
  const [activeTab, setActiveTab] = useState<'manage' | 'add'>('manage');
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<EditorFormState>(EMPTY_FORM);
  const [addForm, setAddForm] = useState<EditorFormState>(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isDark = theme === 'dark';

  const handleStartEdit = (item: MenuItem) => {
    setErrorMsg(null);
    setConfirmDeleteId(null);
    setEditingItemId(item.id);
    setEditForm(itemToFormState(item));
  };

  const handleSeedDatabase = async () => {
    if (!user) return;
    setBusyKey('seed');
    setErrorMsg(null);
    try {
      const seeded = await ensureInitialMenuSeeded(user);
      if (seeded) {
        onNotify('Katalog awal berhasil disinkronkan ke database.');
      }
    } catch (err) {
      setErrorMsg(formatAdminActionError(err, 'Gagal menyinkronkan katalog awal.'));
    } finally {
      setBusyKey(null);
    }
  };

  const handleToggleStock = async (item: MenuItem) => {
    if (!user) return;
    setBusyKey(`stock-${item.id}`);
    setErrorMsg(null);
    try {
      if (!isDatabaseSynced) {
        await ensureInitialMenuSeeded(user);
      }
      const nextStock = !item.inStock;
      await toggleMenuItemStock(item, nextStock, user);
      onNotify(
        `${item.name} ditandai ${nextStock ? 'Tersedia' : 'Habis Stok'}.`
      );
    } catch (err) {
      setErrorMsg(formatAdminActionError(err, 'Gagal memperbarui status stok.'));
    } finally {
      setBusyKey(null);
    }
  };

  const handleSaveEdit = async (e: FormEvent, item: MenuItem) => {
    e.preventDefault();
    if (!user) return;
    setBusyKey(`save-${item.id}`);
    setErrorMsg(null);
    try {
      if (!isDatabaseSynced) {
        await ensureInitialMenuSeeded(user);
      }
      await updateMenuItemDetails(item, formStateToInput(editForm), user);
      setEditingItemId(null);
      onNotify(`Perubahan pada "${editForm.name}" berhasil disimpan.`);
    } catch (err) {
      setErrorMsg(formatAdminActionError(err, 'Gagal menyimpan perubahan menu.'));
    } finally {
      setBusyKey(null);
    }
  };

  const handleCreateMenu = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setBusyKey('create');
    setErrorMsg(null);
    try {
      if (!isDatabaseSynced) {
        await ensureInitialMenuSeeded(user);
      }
      const maxOrder = menuItems.reduce(
        (max, curr) => Math.max(max, curr.sortOrder ?? 0),
        0
      );
      await createMenuItem(formStateToInput(addForm), maxOrder + 1, user);
      onNotify(`Menu baru "${addForm.name}" berhasil ditambahkan.`);
      setAddForm(EMPTY_FORM);
      setActiveTab('manage');
    } catch (err) {
      setErrorMsg(formatAdminActionError(err, 'Gagal menambahkan menu baru.'));
    } finally {
      setBusyKey(null);
    }
  };

  const handleDeleteMenu = async (item: MenuItem) => {
    if (!user) return;
    setBusyKey(`delete-${item.id}`);
    setErrorMsg(null);
    try {
      if (!isDatabaseSynced) {
        await ensureInitialMenuSeeded(user);
      }
      await deleteMenuItem(item.id, user);
      setConfirmDeleteId(null);
      if (editingItemId === item.id) {
        setEditingItemId(null);
      }
      onNotify(`Menu "${item.name}" telah dihapus.`);
    } catch (err) {
      setErrorMsg(formatAdminActionError(err, 'Gagal menghapus menu.'));
    } finally {
      setBusyKey(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface transition-colors duration-200">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant/40 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-surface-container-high text-on-surface hover:text-accent hover:bg-surface-variant border border-outline-variant/40 text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Toko</span>
            </button>

            <div className="hidden sm:flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl overflow-hidden border border-outline-variant/30 shrink-0 bg-surface">
                <ResilientImage
                  src={STORE_INFO.logoUrl}
                  alt="Logo BRONY.JO"
                  className="w-full h-full object-cover"
                  fallbackLabel="BJ"
                />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-widest text-tertiary-ink block">
                  Portal Pengelola
                </span>
                <h1 className="font-serif text-lg font-semibold text-accent leading-tight truncate">
                  Admin Katalog &amp; Stok
                </h1>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              aria-label={
                isDark
                  ? 'Ganti ke mode terang'
                  : 'Ganti ke mode gelap kontras tinggi'
              }
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest border border-outline-variant/50 text-xs font-semibold transition-colors cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-tertiary-ink" aria-hidden="true" />
                  <span className="hidden sm:inline">Terang</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span className="hidden sm:inline">Gelap</span>
                </>
              )}
            </button>

            {user && (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl bg-surface-container text-on-surface-variant hover:text-accent border border-outline-variant/40 text-xs font-semibold transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        {authLoading ? (
          <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/35 p-12 flex flex-col items-center justify-center gap-3 text-on-surface-variant shadow-sm">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
            <p className="text-sm font-medium">Memeriksa sesi verifikasi admin...</p>
          </div>
        ) : !user ? (
          /* Not Signed In View — Type Google Email or Direct Google Sign-In */
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await onSignInGoogle(googleEmailInput);
            }}
            className="max-w-md mx-auto rounded-2xl bg-surface-container-lowest border border-outline-variant/35 p-8 shadow-md text-center space-y-5"
          >
            <div className="w-16 h-16 rounded-2xl overflow-hidden mx-auto border border-outline-variant/30 shadow-sm bg-surface">
              <ResilientImage
                src={STORE_INFO.logoUrl}
                alt="Logo BRONY.JO"
                className="w-full h-full object-cover"
                fallbackLabel="BJ"
              />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary-ink block">
                Akses Terproteksi
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-accent">
                Login Admin Google
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Ketik akun Gmail admin Anda atau langsung klik masuk dengan Google. Hanya akun admin terdaftar yang dapat mengelola katalog.
              </p>
            </div>

            <div className="text-left space-y-1.5">
              <label
                htmlFor="admin-google-email"
                className="block text-xs font-semibold text-on-surface-variant"
              >
                Email Akun Google (opsional)
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="admin-google-email"
                  type="email"
                  value={googleEmailInput}
                  onChange={(e) => setGoogleEmailInput(e.target.value)}
                  placeholder="nama@gmail.com"
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={authSigningIn}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container shadow-md transition-colors cursor-pointer disabled:opacity-60"
            >
              {authSigningIn ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {authSigningIn
                  ? 'Membuka Verifikasi Google...'
                  : 'Masuk dengan Akun Google'}
              </span>
            </button>

            {onSignInGoogleRedirect && (
              <button
                type="button"
                onClick={() => onSignInGoogleRedirect(googleEmailInput)}
                disabled={authSigningIn}
                className="w-full text-xs font-medium text-on-surface-variant hover:text-accent underline underline-offset-4 transition-colors cursor-pointer disabled:opacity-50"
              >
                Pop-up diblokir / buka dari HP? Masuk lewat halaman penuh
              </button>
            )}

            {authError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-error-container text-on-error-container text-xs text-left leading-relaxed flex items-start gap-2"
              >
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}
          </form>
        ) : !isAuthorizedAdmin ? (
          /* Signed In but NOT Authorized Gmail */
          <div className="max-w-md mx-auto rounded-2xl bg-surface-container-lowest border border-outline-variant/35 p-8 shadow-md text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-error-container text-on-error-container mx-auto flex items-center justify-center">
              <ShieldAlert className="w-7 h-7" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-semibold text-on-surface">
                Akses Ditolak
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Akun Google{' '}
                <strong className="text-on-surface">{user.email || 'tidak dikenal'}</strong>{' '}
                {!user.emailVerified
                  ? 'belum terverifikasi'
                  : 'tidak memiliki izin sebagai admin BRONY.JO'}.
              </p>
              <p className="text-xs text-on-surface-variant">
                Hanya akun admin terdaftar yang dapat masuk ke halaman ini.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onSignInGoogle()}
                disabled={authSigningIn}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Ganti Akun Google</span>
              </button>
              <button
                type="button"
                onClick={onBackToStore}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-container-high text-on-surface hover:text-accent text-sm font-semibold transition-colors cursor-pointer"
              >
                <Store className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Toko</span>
              </button>
            </div>
            {authError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-error-container text-on-error-container text-xs text-left leading-relaxed flex items-start gap-2"
              >
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}
          </div>
        ) : (
          /* Verified Admin Dashboard */
          <>
            {/* Status Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-surface-container-low border border-outline-variant/35 shadow-sm">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed/50 dark:bg-primary-fixed/15 text-accent flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-sm sm:text-base font-semibold text-on-surface block">
                    Terverifikasi: {user.email}
                  </span>
                  <span className="text-xs text-on-surface-variant block">
                    Semua perubahan stok, deskripsi, dan menu baru otomatis tampil di halaman pembeli.
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {!isDatabaseSynced && (
                  <button
                    type="button"
                    onClick={handleSeedDatabase}
                    disabled={busyKey === 'seed'}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-tertiary-fixed text-[#271900] text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                  >
                    {busyKey === 'seed' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <RefreshCw className="w-4 h-4" />
                    )}
                    <span>Sinkronkan Data Awal</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onBackToStore}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary text-xs sm:text-sm font-semibold hover:bg-primary-container shadow-sm transition-colors cursor-pointer"
                >
                  <Store className="w-4 h-4" aria-hidden="true" />
                  <span>Selesai &amp; Lihat Katalog Pembeli</span>
                </button>
              </div>
            </div>

            {(errorMsg || menuSyncError) && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-error-container text-on-error-container text-sm flex items-center gap-2"
              >
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {errorMsg ||
                    formatAdminActionError(
                      menuSyncError,
                      'Gagal memuat katalog menu dari database.'
                    )}
                </span>
              </div>
            )}

            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-2.5 border-b border-outline-variant/30 pb-3">
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setActiveTab('manage');
                }}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'manage'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Kelola Stok &amp; Deskripsi ({menuItems.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setActiveTab('add');
                }}
                className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'add'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Tambah Menu Baru</span>
              </button>
            </div>

            {activeTab === 'manage' ? (
              <div className="space-y-4">
                {menuItems.map((item) => {
                  const isEditing = editingItemId === item.id;
                  const isStockBusy = busyKey === `stock-${item.id}`;
                  const isSaveBusy = busyKey === `save-${item.id}`;
                  const isDeleteBusy = busyKey === `delete-${item.id}`;

                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-surface-container-lowest border border-outline-variant/35 p-4 sm:p-5 shadow-xs space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-18 h-18 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                            <ResilientImage
                              src={item.imageUrl}
                              alt={item.imageAlt}
                              className={`w-full h-full object-cover ${
                                !item.inStock ? 'grayscale opacity-70' : ''
                              }`}
                              fallbackLabel={item.name}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-serif text-lg sm:text-xl font-semibold text-on-surface">
                                {item.name}
                              </h3>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                  item.inStock
                                    ? 'bg-tertiary-fixed text-[#271900]'
                                    : 'bg-error-container text-on-error-container'
                                }`}
                              >
                                {item.inStock ? 'Tersedia' : 'Habis Stok'}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-semibold text-accent tabular-nums mt-0.5">
                              {formatRupiah(item.price)} · {item.sizeLabel}
                            </p>
                            <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-2 mt-1">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleStock(item)}
                            disabled={isStockBusy}
                            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                              item.inStock
                                ? 'bg-error-container text-on-error-container hover:opacity-90'
                                : 'bg-primary text-on-primary hover:bg-primary-container'
                            }`}
                          >
                            {isStockBusy ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : item.inStock ? (
                              <PackageX className="w-4 h-4" aria-hidden="true" />
                            ) : (
                              <PackageCheck className="w-4 h-4" aria-hidden="true" />
                            )}
                            <span>
                              {item.inStock ? 'Tandai Habis' : 'Aktifkan Stok'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              isEditing
                                ? setEditingItemId(null)
                                : handleStartEdit(item)
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface-container-highest text-on-surface hover:text-accent text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isEditing ? 'Tutup Edit' : 'Edit Deskripsi & Detail'}</span>
                          </button>

                          {confirmDeleteId === item.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteMenu(item)}
                                disabled={isDeleteBusy}
                                className="px-3 py-2.5 rounded-xl bg-error text-on-error text-xs font-semibold cursor-pointer disabled:opacity-50"
                              >
                                {isDeleteBusy ? 'Menghapus...' : 'Konfirmasi'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-3 py-2.5 rounded-xl bg-surface-container text-on-surface-variant text-xs font-semibold cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              aria-label={`Hapus ${item.name}`}
                              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-surface-container text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Inline Edit Form */}
                      {isEditing && (
                        <form
                          onSubmit={(e) => handleSaveEdit(e, item)}
                          className="pt-4 border-t border-outline-variant/30 space-y-4"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-on-surface">
                                Nama Menu *
                              </label>
                              <input
                                type="text"
                                required
                                minLength={2}
                                maxLength={100}
                                value={editForm.name}
                                onChange={(e) =>
                                  setEditForm((prev) => ({
                                    ...prev,
                                    name: e.target.value,
                                  }))
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-on-surface">
                                Kategori *
                              </label>
                              <select
                                value={editForm.category}
                                onChange={(e) =>
                                  setEditForm((prev) => ({
                                    ...prev,
                                    category: e.target
                                      .value as Exclude<MenuCategory, 'all'>,
                                  }))
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                              >
                                {CATEGORY_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-on-surface">
                                Harga (Rp) *
                              </label>
                              <input
                                type="number"
                                required
                                min={1000}
                                max={50000000}
                                value={editForm.price}
                                onChange={(e) =>
                                  setEditForm((prev) => ({
                                    ...prev,
                                    price: e.target.value,
                                  }))
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm tabular-nums focus:outline-none focus:border-primary"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-on-surface">
                                Ukuran / Berat *
                              </label>
                              <input
                                type="text"
                                required
                                maxLength={60}
                                value={editForm.sizeLabel}
                                onChange={(e) =>
                                  setEditForm((prev) => ({
                                    ...prev,
                                    sizeLabel: e.target.value,
                                  }))
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-on-surface">
                                Label Badge
                              </label>
                              <input
                                type="text"
                                required
                                maxLength={40}
                                value={editForm.badge}
                                onChange={(e) =>
                                  setEditForm((prev) => ({
                                    ...prev,
                                    badge: e.target.value,
                                  }))
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-on-surface">
                                Status Stok
                              </label>
                              <select
                                value={editForm.inStock ? 'available' : 'out'}
                                onChange={(e) =>
                                  setEditForm((prev) => ({
                                    ...prev,
                                    inStock: e.target.value === 'available',
                                  }))
                                }
                                className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                              >
                                <option value="available">
                                  Tersedia (Bisa Dipesan)
                                </option>
                                <option value="out">
                                  Habis Stok (Tidak Bisa Dipesan)
                                </option>
                              </select>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-on-surface">
                              Deskripsi Menu *
                            </label>
                            <textarea
                              required
                              rows={3}
                              minLength={5}
                              maxLength={600}
                              value={editForm.description}
                              onChange={(e) =>
                                setEditForm((prev) => ({
                                  ...prev,
                                  description: e.target.value,
                                }))
                              }
                              className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-on-surface">
                              Tag Bahan (pisahkan dengan koma)
                            </label>
                            <input
                              type="text"
                              maxLength={160}
                              value={editForm.tagsText}
                              onChange={(e) =>
                                setEditForm((prev) => ({
                                  ...prev,
                                  tagsText: e.target.value,
                                }))
                              }
                              className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-on-surface">
                              Foto Menu
                            </label>
                            <PhotoUploadField
                              imageUrl={editForm.imageUrl}
                              previewLabel={editForm.name}
                              onChangeImageUrl={(nextUrl) =>
                                setEditForm((prev) => ({
                                  ...prev,
                                  imageUrl: nextUrl,
                                }))
                              }
                            />
                          </div>

                          <div className="flex items-center justify-end gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setEditingItemId(null)}
                              className="px-4 py-2.5 rounded-xl bg-surface-container text-on-surface-variant text-xs font-semibold cursor-pointer"
                            >
                              Batal
                            </button>
                            <button
                              type="submit"
                              disabled={isSaveBusy}
                              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container shadow-sm cursor-pointer disabled:opacity-50"
                            >
                              {isSaveBusy ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>Simpan Perubahan</span>
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Add New Menu Form */
              <form
                onSubmit={handleCreateMenu}
                className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/35 shadow-sm space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-on-surface">
                      Nama Menu Baru *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      value={addForm.name}
                      onChange={(e) =>
                        setAddForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Contoh: Matcha White Choc Fudgy Brownies"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-on-surface">
                      Kategori *
                    </label>
                    <select
                      value={addForm.category}
                      onChange={(e) =>
                        setAddForm((prev) => ({
                          ...prev,
                          category: e.target.value as Exclude<MenuCategory, 'all'>,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                    >
                      {CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-on-surface">
                      Harga (Rp) *
                    </label>
                    <input
                      type="number"
                      required
                      min={1000}
                      max={50000000}
                      value={addForm.price}
                      onChange={(e) =>
                        setAddForm((prev) => ({ ...prev, price: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm tabular-nums focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-on-surface">
                      Ukuran / Berat *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={60}
                      value={addForm.sizeLabel}
                      onChange={(e) =>
                        setAddForm((prev) => ({
                          ...prev,
                          sizeLabel: e.target.value,
                        }))
                      }
                      placeholder="Ukuran: 20x10 cm"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-on-surface">
                      Label Badge
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={40}
                      value={addForm.badge}
                      onChange={(e) =>
                        setAddForm((prev) => ({ ...prev, badge: e.target.value }))
                      }
                      placeholder="Menu Baru / Best Seller"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-on-surface">
                      Warna Badge
                    </label>
                    <select
                      value={addForm.badgeVariant}
                      onChange={(e) =>
                        setAddForm((prev) => ({
                          ...prev,
                          badgeVariant: e.target.value as MenuItem['badgeVariant'],
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                    >
                      {BADGE_VARIANT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface">
                    Deskripsi Menu *
                  </label>
                  <textarea
                    required
                    rows={3}
                    minLength={5}
                    maxLength={600}
                    value={addForm.description}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Jelaskan bahan premium, cita rasa, dan keistimewaan menu ini..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-on-surface">
                      Tag Bahan (maks. 5, pisahkan koma)
                    </label>
                    <input
                      type="text"
                      maxLength={160}
                      value={addForm.tagsText}
                      onChange={(e) =>
                        setAddForm((prev) => ({
                          ...prev,
                          tagsText: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-on-surface">
                      Status Stok Awal
                    </label>
                    <select
                      value={addForm.inStock ? 'available' : 'out'}
                      onChange={(e) =>
                        setAddForm((prev) => ({
                          ...prev,
                          inStock: e.target.value === 'available',
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-on-surface text-sm focus:outline-none focus:border-primary"
                    >
                      <option value="available">Tersedia (Bisa Dipesan)</option>
                      <option value="out">Habis Stok (Tidak Bisa Dipesan)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-on-surface">
                    Foto Menu (opsional)
                  </label>
                  <PhotoUploadField
                    imageUrl={addForm.imageUrl}
                    previewLabel={addForm.name}
                    onChangeImageUrl={(nextUrl) =>
                      setAddForm((prev) => ({
                        ...prev,
                        imageUrl: nextUrl,
                      }))
                    }
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={busyKey === 'create'}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container shadow-md transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {busyKey === 'create' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>Simpan &amp; Terbitkan Menu</span>
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </main>
    </div>
  );
}
