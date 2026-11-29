import { useState } from 'react';
import { BookOpen, ArrowRight, X, MessageCircle, Sparkles } from 'lucide-react';
import { ARTICLES, ArticleItem, buildWhatsAppUrl } from '../data/bronyjoData';
import { ResilientImage } from './ResilientImage';
import { InteractiveCard } from './InteractiveCard';

export function ArticlesSection() {
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const leadArticle = ARTICLES[0];
  const secondaryArticle = ARTICLES[1];
  const compactArticles = ARTICLES.slice(2);

  return (
    <section
      id="kisah-rasa"
      data-gsap-section
      className="w-full bg-surface-container-lowest py-12 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-xl">
            <div className="overflow-hidden">
              <span
                data-gsap-line
                className="text-[13px] tracking-[0.14em] text-tertiary-ink font-bold uppercase block"
              >
                Jurnal Pâtisserie • BRONY.JO
              </span>
            </div>
            <div className="overflow-hidden">
              <h2
                data-gsap-line
                className="font-serif text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px] tracking-[-0.01em] text-accent font-semibold [text-wrap:balance]"
              >
                Kisah &amp; Seni di Balik Rasa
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
                Menelusuri seluk beluk teknik memanggang, filosofi bahan alami, hingga cara
                terbaik merayakan setiap gigitan manis di rumah.
              </p>
            </div>
          </div>
          <div
            data-gsap-stagger
            className="inline-flex items-center gap-2 text-accent text-[13px] font-semibold"
          >
            <span>Edisi Koleksi Rasa 2025</span>
            <BookOpen className="w-[18px] h-[18px]" aria-hidden="true" />
          </div>
        </div>

        {/* Articles Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* ARTICLE 1: Lead Magazine Card (Spans 7 cols) */}
          <InteractiveCard
            index={0}
            className="lg:col-span-7 rounded-2xl bg-surface-container-low dark:border dark:border-outline-variant/30 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
          >
            <div className="relative overflow-hidden aspect-[16/9] bg-surface-container">
              <ResilientImage
                src={leadArticle.imageUrl}
                alt={leadArticle.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackLabel={leadArticle.title}
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface/95 backdrop-blur-sm text-accent text-[11px] tracking-wider font-bold border border-outline-variant/25">
                {leadArticle.category}
              </div>
            </div>
            <div className="p-6 flex flex-col space-y-2.5 flex-1 justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-on-surface-variant text-[12px] font-semibold">
                  <span>{leadArticle.date}</span>
                  <span aria-hidden="true">•</span>
                  <span>{leadArticle.readTime}</span>
                </div>
                <h3 className="font-serif text-[22px] leading-[30px] text-on-surface font-semibold group-hover:text-accent transition-colors">
                  {leadArticle.title}
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {leadArticle.excerpt}
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveArticle(leadArticle)}
                  className="inline-flex items-center gap-1.5 text-accent text-[13px] font-semibold group-hover:translate-x-1 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  <span>{leadArticle.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </InteractiveCard>

          {/* ARTICLE 2: Secondary Highlight (Spans 5 cols) */}
          <InteractiveCard
            index={1}
            className="lg:col-span-5 rounded-2xl bg-surface-container-low dark:border dark:border-outline-variant/30 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
          >
            <div className="relative overflow-hidden aspect-[4/3] bg-surface-container">
              <ResilientImage
                src={secondaryArticle.imageUrl}
                alt={secondaryArticle.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackLabel={secondaryArticle.title}
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface/95 backdrop-blur-sm text-secondary-ink text-[11px] tracking-wider font-bold border border-outline-variant/25">
                {secondaryArticle.category}
              </div>
            </div>
            <div className="p-6 flex flex-col space-y-2.5 flex-1 justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-on-surface-variant text-[12px] font-semibold">
                  <span>{secondaryArticle.date}</span>
                  <span aria-hidden="true">•</span>
                  <span>{secondaryArticle.readTime}</span>
                </div>
                <h3 className="font-serif text-[22px] leading-[30px] text-on-surface font-semibold group-hover:text-accent transition-colors">
                  {secondaryArticle.title}
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {secondaryArticle.excerpt}
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveArticle(secondaryArticle)}
                  className="inline-flex items-center gap-1.5 text-accent text-[13px] font-semibold group-hover:translate-x-1 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  <span>{secondaryArticle.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </InteractiveCard>

          {/* ARTICLES 3 & 4: Compact Horizontal Cards (6 cols each) */}
          {compactArticles.map((article, idx) => (
            <InteractiveCard
              key={article.id}
              index={idx + 2}
              className="lg:col-span-6 rounded-2xl bg-surface-container dark:border dark:border-outline-variant/30 p-6 shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row gap-4 h-full">
                <div className="relative w-full md:w-44 h-44 rounded-xl overflow-hidden shrink-0 bg-surface-variant">
                  <ResilientImage
                    src={article.imageUrl}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackLabel={article.title}
                  />
                </div>
                <div className="flex flex-col justify-between space-y-2">
                  <div>
                    <div className="flex items-center gap-2 text-on-surface-variant text-[12px] font-semibold mb-1">
                      <span>{article.category}</span>
                      <span aria-hidden="true">•</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h4 className="text-[18px] leading-[26px] text-on-surface font-semibold group-hover:text-accent transition-colors">
                      {article.title}
                    </h4>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant line-clamp-2 mt-1">
                      {article.excerpt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1 text-accent text-[13px] font-semibold group-hover:underline w-fit cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    <span>{article.ctaLabel} →</span>
                  </button>
                </div>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            data-lenis-prevent
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface-container-lowest shadow-2xl border border-outline-variant/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-surface-container">
              <ResilientImage
                src={activeArticle.imageUrl}
                alt={activeArticle.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={activeArticle.title}
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Tutup artikel"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface/95 text-on-surface hover:text-accent flex items-center justify-center shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-on-surface-variant">
                <span className="text-accent">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h3
                id="article-modal-title"
                className="font-serif text-2xl sm:text-[28px] leading-snug text-accent font-semibold"
              >
                {activeArticle.title}
              </h3>

              <div className="space-y-3 text-[15px] leading-relaxed text-on-surface-variant">
                {activeArticle.fullContent.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-tertiary-ink">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Catatan Dapur BRONY.JO</span>
                </div>
                <p className="text-sm text-on-surface">{activeArticle.chefTip}</p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-surface-container-high">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2.5 rounded-xl bg-surface-container text-on-surface-variant hover:text-on-surface text-sm font-semibold cursor-pointer"
                >
                  Tutup
                </button>
                <a
                  href={buildWhatsAppUrl(activeArticle.waPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Tanya &amp; Pesan via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
