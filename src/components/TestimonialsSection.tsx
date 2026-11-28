import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/bronyjoData';
import { InteractiveCard } from './InteractiveCard';

export function TestimonialsSection() {
  return (
    <section
      data-gsap-section
      className="w-full bg-primary dark:bg-surface-container-low text-white dark:text-on-surface dark:border-y dark:border-outline-variant/30 py-12 lg:py-16 overflow-x-clip relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
          <div className="overflow-hidden">
            <span
              data-gsap-line
              className="text-[11px] uppercase tracking-widest text-[#ffdbd0] dark:text-tertiary-ink block font-bold"
            >
              Kata Sahabat Rasa
            </span>
          </div>
          <div className="overflow-hidden">
            <h2
              data-gsap-line
              className="font-serif text-[32px] leading-[40px] lg:text-[40px] lg:leading-[48px] font-semibold [text-wrap:balance] text-white dark:text-accent"
            >
              Mengapa Warga Manado Memilih Brony.Jo
            </h2>
          </div>
          <div
            data-gsap-rule
            aria-hidden="true"
            className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-tertiary-fixed-dim to-transparent"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((item, index) => (
            <InteractiveCard
              key={item.id}
              index={index}
              variant="dark"
              className="p-6 rounded-2xl bg-[#3a0b00]/35 dark:bg-surface-container-lowest dark:border dark:border-outline-variant/30 backdrop-blur-md shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-[#ffdeaa] dark:text-tertiary-ink" aria-label="Rating 5 dari 5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-[14px] leading-relaxed text-[#f7f3ec] dark:text-on-surface-variant italic">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-white/15 dark:border-outline-variant/30">
                <div className="w-9 h-9 rounded-full bg-secondary-container text-[#2e140b] flex items-center justify-center font-bold text-sm shrink-0">
                  {item.initials}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#fdf9f2] dark:text-on-surface">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#ffdbd0] dark:text-accent">
                    {item.location}
                  </p>
                </div>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
