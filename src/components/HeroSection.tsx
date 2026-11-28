import { BadgeCheck, Coffee, MessageCircle, Navigation, Croissant } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/bronyjoData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const waHeroUrl = buildWhatsAppUrl(
    'Halo Brony.Jo, saya ingin memesan fresh baked treats'
  );

  return (
    <section
      id="top"
      className="relative w-full overflow-x-clip bg-surface py-10 lg:py-24"
    >
      {/* Ambient Warm Glow Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-br from-primary-fixed/20 via-tertiary-fixed/30 to-transparent blur-3xl opacity-70"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-5">
            {/* Quality Highlights */}
            <div className="gsap-hero-stagger flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-widest font-bold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-tertiary-ink border border-outline-variant/30 shadow-sm">
                <BadgeCheck className="w-4 h-4 text-tertiary-ink shrink-0" aria-hidden="true" />
                <span>100% Halal &amp; Premium Ingredients</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-secondary-ink border border-outline-variant/30 shadow-sm">
                <Coffee className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>French Butter &amp; Couverture Chocolate</span>
              </span>
            </div>

            {/* Master Headline with Masked Line Reveals */}
            <div className="space-y-2 w-full">
              <div className="overflow-hidden">
                <span className="gsap-hero-line text-[13px] tracking-[0.2em] text-accent font-bold uppercase block">
                  Oven-Fresh Confections • Tikala, Manado
                </span>
              </div>
              <h1 className="font-serif text-[36px] leading-[44px] sm:text-[52px] sm:leading-[60px] lg:text-[56px] lg:leading-[64px] tracking-[-0.02em] font-bold text-on-surface [text-wrap:balance]">
                <span className="block overflow-hidden">
                  <span className="gsap-hero-line block">Life is Short,</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="gsap-hero-line block">
                    <span className="font-serif italic text-accent underline decoration-tertiary-fixed-dim decoration-wavy decoration-1 underline-offset-8">
                      Eat Brony.Jo
                    </span>{' '}
                    First.
                  </span>
                </span>
              </h1>
            </div>

            {/* Architectural Hairline Divider */}
            <div
              aria-hidden="true"
              className="gsap-hero-rule h-px w-28 bg-gradient-to-r from-accent via-tertiary-fixed-dim to-transparent"
            />

            {/* Description */}
            <div className="overflow-hidden">
              <p className="gsap-hero-line text-[16px] leading-[26px] text-on-surface-variant max-w-xl">
                Menghadirkan keajaiban artisan baking di Manado. Sensasi renyahnya{' '}
                <em>shiny crackly crust</em>, lelehan cokelat murni Belgia yang legit,
                kelembutan <em>creamy</em> Basque Burnt Cheesecake berkaramel, serta{' '}
                <em>thick chewy soft cookies</em> panggang harian.
              </p>
            </div>

            {/* Primary Actions */}
            <div className="gsap-hero-stagger flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto">
              <a
                href={waHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-on-primary text-[13px] tracking-[0.06em] font-semibold hover:bg-primary-container transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>WhatsApp: {STORE_INFO.whatsappDisplay}</span>
              </a>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-surface-container-low text-secondary-ink border border-outline-variant/40 text-[13px] tracking-[0.06em] font-semibold hover:bg-surface-container-high transition-all duration-200 shadow-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Navigation className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Petunjuk Maps</span>
              </a>
            </div>

            {/* Feature Metrics */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-3 w-full max-w-lg">
              <div className="gsap-hero-stagger flex flex-col">
                <span className="font-serif text-[22px] leading-[30px] text-accent font-semibold tabular-nums">
                  100%
                </span>
                <span className="text-[11px] tracking-[0.12em] font-bold text-on-surface-variant uppercase">
                  Murni Halal
                </span>
              </div>
              <div className="gsap-hero-stagger flex flex-col">
                <span className="font-serif text-[22px] leading-[30px] text-accent font-semibold">
                  Daily
                </span>
                <span className="text-[11px] tracking-[0.12em] font-bold text-on-surface-variant uppercase">
                  Fresh Ovens
                </span>
              </div>
              <div className="gsap-hero-stagger flex flex-col">
                <span className="font-serif text-[22px] leading-[30px] text-accent font-semibold tabular-nums">
                  0%
                </span>
                <span className="text-[11px] tracking-[0.12em] font-bold text-on-surface-variant uppercase">
                  Pengawet Kimia
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual Collage */}
          <div className="lg:col-span-5 relative gsap-hero-card">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Background Terracotta Card Accent */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-primary to-primary-container opacity-90 rotate-2 shadow-2xl"
              />

              {/* Foreground Card */}
              <div className="relative rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-4 shadow-2xl transition-transform duration-500">
                <div className="relative overflow-hidden rounded-xl aspect-[4/5] group bg-surface-container">
                  <ResilientImage
                    src={STORE_INFO.heroImageUrl}
                    alt={STORE_INFO.heroImageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    fallbackLabel="Signature Fudgy Brownies"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-90"
                  />

                  {/* Top Tag */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/95 backdrop-blur-sm text-accent text-[11px] tracking-[0.1em] font-bold shadow-md">
                    <span>Panggang Hari Ini • Manado</span>
                  </div>

                  {/* Bottom Signature Caption */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-serif text-[22px] leading-tight font-semibold text-[#fdf9f2]">
                      Signature Fudgy Brownies
                    </p>
                    <p className="text-[14px] leading-[22px] text-[#ebe8e1] line-clamp-1 mt-0.5">
                      Tekstur basah lumer dengan couverture dark chocolate asli
                    </p>
                  </div>
                </div>

                {/* Mini Quote Callout beneath photo */}
                <div className="mt-3 p-3.5 rounded-xl bg-surface-container flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] tracking-[0.12em] uppercase text-tertiary-ink block font-bold">
                      Resep Rahasia Keluarga
                    </span>
                    <span className="text-[14px] text-on-surface font-medium">
                      Bahan Premium • Rasa Tak Terlupakan
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-primary-fixed text-[#7e2505] flex items-center justify-center shadow-inner shrink-0">
                    <Croissant className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
