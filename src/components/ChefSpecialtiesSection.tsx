import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

const CHEF_SPECIALTIES = [
  {
    id: 'pizza-artisanale',
    kicker: 'Forno · Pâte maturée',
    title: 'Pizza artisanale cuite au four',
    description:
      'Une pâte légère à fermentation lente façonnée à la main, garnie de sauce tomate San Marzano, mozzarella fior di latte et basilic frais, saisie à haute température pour une croûte aérienne et dorée.',
    image: '/src/assets/images/chef_artisan_pizza_1795709306179.jpg',
    alt: 'Pizza artisanale cuite au four à la croûte dorée et feuilles de basilic frais',
  },
  {
    id: 'pates-fraiches',
    kicker: 'Pasta Fresca · Fatto in casa',
    title: 'Pâtes fraîches préparées avec passion',
    description:
      'Des pâtes soyeuses cuites al dente et liées à la minute avec des sauces généreuses, fromages affinés et herbes aromatiques pour révéler la richesse de chaque ingrédient.',
    image: '/src/assets/images/chef_fresh_pasta_1795709306249.jpg',
    alt: 'Pâtes fraîches servies dans un bol en céramique avec copeaux de fromage affiné',
  },
  {
    id: 'burrata-italienne',
    kicker: 'Antipasto · Freschezza',
    title: 'Burrata italienne accompagnée de produits frais',
    description:
      'Une burrata au cœur fondant servie avec des tomates cerises gorgées de soleil, jeunes pousses de basilic, fleur de sel et huile d’olive extra vierge pressée à froid.',
    image: '/src/assets/images/chef_burrata_fresca_1795709306465.jpg',
    alt: 'Burrata italienne crémeuse accompagnée de tomates cerises colorées et basilic',
  },
];

const SAVOIR_FAIRE_PILLARS = [
  {
    title: 'Farine italienne & maturation lente',
    detail: 'Pour une pâte digeste, alvéolée et croustillante sur les bords.',
  },
  {
    title: 'Tomates & huile d’olive extra vierge',
    detail: 'Sélectionnées pour leur douceur naturelle et leur parfum méditerranéen.',
  },
  {
    title: 'Fromages italiens affinés',
    detail: 'Mozzarella fior di latte, burrata crémeuse, Parmigiano et Pecorino.',
  },
];

export function ChefSpecialtiesSection() {
  return (
    <section id="specialites" className="bg-[#183D32] text-[#F7F2E8] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-12 border-b border-[#F7F2E8]/15">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#E7DCC9] mb-3">
              Spécialités du chef
            </p>
            <h2
              className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F7F2E8] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Trois signatures de notre maison
            </h2>
          </div>

          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#E7DCC9] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Voir toute la carte</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 3 Featured Specialties */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CHEF_SPECIALTIES.map((specialty) => (
            <article key={specialty.id} className="group flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#20201D] mb-5">
                <ResilientImage
                  src={specialty.image}
                  alt={specialty.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <p className="text-xs text-[#E7DCC9]/85 tracking-wide mb-2">{specialty.kicker}</p>
              <h3 className="font-serif-display text-2xl font-semibold text-[#F7F2E8] mb-3 leading-snug">
                {specialty.title}
              </h3>
              <p className="text-sm text-[#E7DCC9]/90 leading-relaxed">{specialty.description}</p>
            </article>
          ))}
        </div>

        {/* Fresh Ingredients & Savoir-Faire Band */}
        <div className="mt-16 pt-12 border-t border-[#F7F2E8]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E7DCC9]/80 mb-2">
              Produits frais &amp; savoir-faire
            </p>
            <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#F7F2E8] leading-snug">
              La vérité du goût commence par la matière première
            </h3>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {SAVOIR_FAIRE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#F7F2E8]/[0.06] border border-[#F7F2E8]/12 rounded-sm p-5"
              >
                <h4 className="font-serif-display text-lg font-semibold text-[#F7F2E8] mb-2">
                  {pillar.title}
                </h4>
                <p className="text-sm text-[#E7DCC9]/85 leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
