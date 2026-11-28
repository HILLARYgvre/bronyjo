import { Cookie, Sparkles, Award, Truck } from 'lucide-react';
import { InteractiveCard } from './InteractiveCard';

const PILLARS = [
  {
    icon: Cookie,
    title: 'Crust Mengkilap Alami',
    description:
      'Teknik pengocokan gula dan telur pada suhu presisi menghasilkan lapisan tipis renyah (shiny crust) tanpa pemanis buatan.',
  },
  {
    icon: Sparkles,
    title: 'Mentega Asli Prancis',
    description:
      'Aroma harum gurih khas mentega Eropa bermutu tinggi melengkapi manisnya cokelat couverture murni.',
  },
  {
    icon: Award,
    title: 'Jaminan Halal 100%',
    description:
      'Setiap bahan baku cokelat, ekstrak vanila murni, keju, dan tepung tersertifikasi halal tanpa alkohol atau gelatin non-halal.',
  },
  {
    icon: Truck,
    title: 'Kurir Cepat Manado',
    description:
      'Pesan pagi, kami antar siang dalam kemasan eksklusif kedap udara khusus menjaga kehangatan dan keutuhan kue.',
  },
];

export function PillarsSection() {
  return (
    <section
      id="keunggulan"
      data-gsap-section
      className="w-full bg-surface-container-low py-10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-6">
        <div
          data-gsap-rule
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-outline-variant/60 via-outline-variant/30 to-transparent"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((pillar, index) => {
            const IconComponent = pillar.icon;
            return (
              <InteractiveCard
                key={pillar.title}
                as="div"
                index={index}
                className="p-6 rounded-2xl bg-surface-container-lowest dark:border dark:border-outline-variant/30 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col space-y-2"
              >
                <div className="w-12 h-12 rounded-xl bg-surface-container-high text-accent flex items-center justify-center mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <IconComponent className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] leading-[26px] tracking-[0.01em] text-accent font-semibold">
                  {pillar.title}
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {pillar.description}
                </p>
              </InteractiveCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
