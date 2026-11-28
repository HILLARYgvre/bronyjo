import { MessageCircle, FileText, ShieldCheck, Phone } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/bronyjoData';
import { ResilientImage } from './ResilientImage';

export function FinalCtaAndFooter() {
  const waConsultUrl = buildWhatsAppUrl(
    'Halo Admin Brony.Jo, saya ingin konsultasi pesanan kue khusus'
  );

  return (
    <>
      {/* Editorial Call-To-Action Section */}
      <section
        data-gsap-section
        className="w-full bg-surface-container py-12 lg:py-16 border-t border-outline-variant/30"
      >
        <div className="max-w-5xl mx-auto px-6 text-center flex flex-col items-center space-y-4">
          <div className="overflow-hidden">
            <span
              data-gsap-line
              className="text-[11px] uppercase tracking-widest text-tertiary-ink font-bold block"
            >
              Pesanan Acara • Arisan • Ulang Tahun • Hampers Hari Raya
            </span>
          </div>
          <div className="overflow-hidden">
            <h2
              data-gsap-line
              className="font-serif text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px] text-accent font-semibold [text-wrap:balance]"
            >
              Rayakan Setiap Momen Istimewa Bersama BRONY.JO Manado
            </h2>
          </div>
          <div
            data-gsap-rule
            aria-hidden="true"
            className="h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent"
          />
          <div className="overflow-hidden">
            <p
              data-gsap-line
              className="text-[16px] leading-[26px] text-on-surface-variant max-w-2xl"
            >
              Konsultasikan kebutuhan suvenir kue premium, custom ribbon gift box, hingga
              paket pengiriman ke seluruh Manado dan sekitarnya langsung dengan tim
              konsultan kami.
            </p>
          </div>
          <div
            data-gsap-stagger
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <a
              href={waConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container shadow-xl hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Hubungi WhatsApp ({STORE_INFO.whatsappIntlDisplay})</span>
            </a>
            <a
              href={STORE_INFO.pricelistPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-surface-container-highest text-accent border border-outline-variant/30 text-[13px] font-semibold hover:bg-surface-variant transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FileText className="w-5 h-5" aria-hidden="true" />
              <span>Buka Katalog PDF</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-surface-container-low text-on-surface pt-12 pb-8 border-t border-outline-variant/25 shadow-[0_-2px_12px_rgba(58,30,20,0.03)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8">
            {/* Brand Bio */}
            <div className="lg:col-span-4 flex flex-col space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg overflow-hidden shrink-0 bg-surface-container">
                  <ResilientImage
                    src={STORE_INFO.logoUrl}
                    alt="Bronyjo Logo"
                    className="h-8 w-8 object-contain"
                    fallbackLabel="BJ"
                  />
                </div>
                <span className="font-serif text-[22px] text-accent font-semibold">
                  {STORE_INFO.brandName}
                </span>
              </div>
              <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-sm">
                Haute artisan patisserie di Manado yang merayakan kehangatan cokelat murni
                Belgia, fudgy brownies otentik, chewy soft cookies, dan burnt cheesecake
                beraroma karamel.
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-highest border border-outline-variant/30 w-fit">
                <ShieldCheck className="w-4 h-4 text-tertiary-ink shrink-0" aria-hidden="true" />
                <span className="text-[11px] text-on-surface tracking-wide uppercase font-semibold">
                  100% Halal &amp; Tanpa Pengawet
                </span>
              </div>
            </div>

            {/* Storefront Location */}
            <div className="lg:col-span-3 flex flex-col space-y-2">
              <h4 className="text-[18px] text-accent font-semibold tracking-wide">
                Lokasi Butik Rasa
              </h4>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                {STORE_INFO.address}
              </p>
              <div className="pt-1">
                <span className="text-[11px] uppercase tracking-wider text-tertiary-ink block font-bold">
                  Jam Operasional:
                </span>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {STORE_INFO.hoursFooterWeekday}
                  <br />
                  {STORE_INFO.hoursFooterSunday}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 flex flex-col space-y-2">
              <h4 className="text-[18px] text-accent font-semibold tracking-wide">
                Eksplorasi
              </h4>
              <ul className="space-y-1.5 text-[14px] text-on-surface-variant">
                <li>
                  <a href="#top" className="hover:text-accent transition-colors">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#katalog-menu" className="hover:text-accent transition-colors">
                    Katalog Menu &amp; Harga
                  </a>
                </li>
                <li>
                  <a href="#kisah-rasa" className="hover:text-accent transition-colors">
                    Artikel &amp; Kisah Rasa
                  </a>
                </li>
                <li>
                  <a href="#keunggulan" className="hover:text-accent transition-colors">
                    Bahan Premium
                  </a>
                </li>
                <li>
                  <a href="#lokasi-butik" className="hover:text-accent transition-colors">
                    Lokasi &amp; Outlet
                  </a>
                </li>
              </ul>
            </div>

            {/* Delivery & Concierge */}
            <div className="lg:col-span-3 flex flex-col space-y-3">
              <h4 className="text-[18px] text-accent font-semibold tracking-wide">
                Layanan Pengiriman
              </h4>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Melayani kurir instan seputar Kota Manado, pengiriman hampers kustom, dan
                pengiriman antarkota Sulawesi Utara.
              </p>
              <div className="flex flex-col gap-1.5">
                <a
                  href={waConsultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] text-accent hover:underline font-semibold transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{STORE_INFO.whatsappIntlDisplay} (Order Concierge)</span>
                </a>
                <span className="text-[11px] text-outline font-semibold">
                  Follow Instagram: {STORE_INFO.instagram}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[12px] text-on-surface-variant">
              © 2025 BRONY.JO Manado. Seluruh Hak Cipta Dilindungi.
            </p>
            <span className="text-[12px] text-on-surface-variant">
              Artisan Bakery • Confectionery &amp; Patisserie
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
