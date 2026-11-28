import { useState } from 'react';
import { MessageCircle, Menu, X, ShoppingBag, Sun, Moon } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/bronyjoData';
import { ResilientImage } from './ResilientImage';
import type { ThemeMode } from '../App';

interface HeaderProps {
  totalItems: number;
  onOpenOrderDrawer: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Menu', href: '#katalog-menu' },
  { label: 'Reservasi Hamper', href: '#reservasi-hampers' },
  { label: 'Kisah Rasa', href: '#kisah-rasa' },
  { label: 'Lokasi Butik', href: '#lokasi-butik' },
];

export function Header({
  totalItems,
  onOpenOrderDrawer,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const waDirectUrl = buildWhatsAppUrl(
    'Halo Brony.Jo, saya ingin memesan fresh baked treats'
  );

  return (
    <header className="relative md:sticky md:top-0 w-full z-40 bg-surface/95 backdrop-blur-md border-b border-outline-variant/40 shadow-sm transition-colors duration-200">
      <div className="h-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-full flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Lockup */}
          <a
            href="#top"
            className="flex items-center gap-3 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <div className="h-9 w-9 rounded-lg overflow-hidden shrink-0 bg-surface-container-low">
              <ResilientImage
                src={STORE_INFO.logoUrl}
                alt="Bronyjo Logo"
                className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105"
                fallbackLabel="BJ"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif font-bold text-[20px] tracking-tight text-accent leading-tight transition-colors whitespace-nowrap">
                {STORE_INFO.brandName}
              </span>
              <span className="text-[9px] tracking-[0.22em] uppercase text-secondary-ink font-semibold whitespace-nowrap">
                {STORE_INFO.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-8" aria-label="Navigasi utama">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[13px] tracking-wider uppercase whitespace-nowrap shrink-0 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm ${
                  index === 0
                    ? 'font-semibold text-accent border-b-2 border-accent'
                    : 'font-medium text-on-surface-variant hover:text-accent hover:border-b-2 hover:border-accent/50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Primary Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={onOpenOrderDrawer}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-surface-container-high text-accent font-semibold text-xs hover:bg-surface-variant transition-colors whitespace-nowrap shrink-0 cursor-pointer border border-outline-variant/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={`Lihat keranjang pesanan (${totalItems} item)`}
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{totalItems}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap kontras tinggi'}
              title={isDark ? 'Mode Terang' : 'Mode Gelap'}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 sm:px-3.5 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest border border-outline-variant/50 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-tertiary-ink shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Terang</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Gelap</span>
                </>
              )}
            </button>

            <a
              href={waDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-[12px] tracking-wider uppercase font-semibold hover:bg-primary-container transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-4 h-4 text-tertiary-fixed-dim" aria-hidden="true" />
              <span>Pesan WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-surface-container text-accent hover:bg-surface-container-high border border-outline-variant/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant/30 bg-surface px-6 py-4 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2" aria-label="Navigasi seluler">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-xl text-sm font-semibold text-on-surface hover:bg-surface-container-low hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={waDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-on-primary text-xs tracking-wider uppercase font-semibold hover:bg-primary-container transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-tertiary-fixed-dim" aria-hidden="true" />
            <span>Pesan WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
