import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  FileText,
  Store,
} from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/bronyjoData';
import { ResilientImage } from './ResilientImage';

export function LocationSection() {
  const waConciergeUrl = buildWhatsAppUrl(
    'Halo Brony.Jo, saya ingin menanyakan jam pick-up dan stok di outlet Tikala.'
  );

  return (
    <section
      id="lokasi-butik"
      data-gsap-section
      className="w-full bg-surface py-12 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Outlet Info & Storefront Details */}
          <div className="lg:col-span-5 flex flex-col space-y-5">
            <div className="space-y-2">
              <div className="overflow-hidden">
                <span
                  data-gsap-line
                  className="text-[13px] tracking-[0.14em] text-tertiary-ink font-bold uppercase block"
                >
                  Kunjungi Dapur Panggang Kami
                </span>
              </div>
              <div className="overflow-hidden">
                <h2
                  data-gsap-line
                  className="font-serif text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px] tracking-[-0.01em] text-accent font-semibold [text-wrap:balance]"
                >
                  Outlet &amp; Pick-up Point Manado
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
                  className="text-[14px] leading-relaxed text-on-surface-variant"
                >
                  Nikmati aroma cokelat dan mentega segar yang baru saja keluar dari oven.
                  Anda dapat membeli langsung atau melakukan pick-up pesanan online di
                  butik kami.
                </p>
              </div>
            </div>

            <div
              data-gsap-stagger
              className="space-y-4 p-5 rounded-2xl bg-surface-container-low border border-outline-variant/30"
            >
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[16px] text-on-surface font-semibold">
                    Alamat Lengkap
                  </p>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {STORE_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[16px] text-on-surface font-semibold">
                    Jam Operasional Toko
                  </p>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {STORE_INFO.hoursOutlet}
                    <br />
                    {STORE_INFO.hoursOutletClosed}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[16px] text-on-surface font-semibold">
                    Layanan Concierge WhatsApp
                  </p>
                  <a
                    href={waConciergeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-accent font-bold hover:underline tabular-nums"
                  >
                    {STORE_INFO.whatsappIntlDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Maps & Direction CTA */}
            <div data-gsap-stagger className="flex flex-wrap gap-3">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container transition-all duration-200 shadow-md whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Buka di Google Maps</span>
              </a>
              <a
                href={STORE_INFO.pricelistPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant/30 text-[13px] font-semibold hover:bg-surface-variant transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Unduh Pricelist</span>
              </a>
            </div>
          </div>

          {/* Stylized Map Viewport */}
          <div data-gsap-stagger className="lg:col-span-7">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl bg-surface-container-high border-4 border-surface-container-lowest dark:border-outline-variant/40">
              <div className="w-full h-96 lg:h-[440px]">
                <ResilientImage
                  src={STORE_INFO.mapImageUrl}
                  alt={`Peta lokasi ${STORE_INFO.brandName} di ${STORE_INFO.address}`}
                  className="w-full h-full object-cover"
                  fallbackLabel="Peta Butik BRONY.JO Tikala, Manado"
                />
              </div>

              {/* Floating Overlay Badge on Map */}
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs p-3.5 rounded-xl bg-surface/95 backdrop-blur-md shadow-lg border border-outline-variant/30 flex items-center gap-3 hover:bg-surface transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <Store className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] font-bold text-accent">
                    BRONY.JO Tikala
                  </span>
                  <span className="text-[11px] text-on-surface-variant">
                    Parkir luas &amp; ramah pick-up ojek online
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
