import { ArrowRight } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="accueil" className="relative bg-[#20201D] text-[#F7F2E8]">
      {/* Full-bleed Hero Viewport */}
      <div className="relative min-h-[82vh] md:min-h-[88vh] flex items-end">
        <div className="absolute inset-0 overflow-hidden">
          <ResilientImage
            src="/src/assets/images/hero_italian_dining_1795709305448.jpg"
            alt="Table italienne authentique chez Italiano Vero avec pizza au four, pâtes fraîches et burrata"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#20201D]/90 via-[#20201D]/55 to-[#20201D]/35"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-28 pb-14 md:pb-20">
          <div className="max-w-3xl">
            <p className="text-sm sm:text-base tracking-wide text-[#E7DCC9] mb-4 font-medium">
              <span className="italic font-serif-display text-lg sm:text-xl text-[#F7F2E8]">
                {RESTAURANT_CONFIG.slogan}
              </span>
              <span className="mx-2.5 text-[#E7DCC9]/60" aria-hidden="true">
                ·
              </span>
              <span>
                {RESTAURANT_CONFIG.city}, {RESTAURANT_CONFIG.country}
              </span>
            </p>

            <h1
              className="font-serif-display font-semibold tracking-tight text-[#F7F2E8] leading-[1.06] mb-5"
              style={{
                fontSize: 'clamp(2.5rem, 5.2vw, 4.35rem)',
                textWrap: 'balance',
              }}
            >
              L&rsquo;Italie dans toute son authenticité
            </h1>

            <p className="text-base sm:text-lg text-[#F7F2E8]/90 leading-relaxed max-w-2xl mb-8">
              Des ingrédients frais, des recettes traditionnelles et une passion pour la cuisine
              italienne.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-medium rounded-sm bg-[#B83A32] text-[#F7F2E8] hover:bg-[#9E2E27] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F2E8]"
              >
                <span>Découvrir notre menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#reservation"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-medium rounded-sm border border-[#F7F2E8]/45 bg-[#20201D]/45 text-[#F7F2E8] hover:bg-[#F7F2E8] hover:text-[#20201D] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F2E8]"
              >
                Réserver une table
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Short Presentation Band */}
      <div className="bg-[#183D32] text-[#F7F2E8] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <p className="font-serif-display text-2xl sm:text-3xl font-medium text-[#F7F2E8] leading-snug">
              Une table chaleureuse au cœur de Casablanca
            </p>
          </div>
          <div className="lg:col-span-8 lg:pl-8 lg:border-l lg:border-[#F7F2E8]/15">
            <p className="text-sm sm:text-base text-[#E7DCC9] leading-relaxed max-w-3xl">
              Italiano Vero vous invite à savourer une véritable expérience culinaire italienne :
              pizzas artisanales à la pâte maturée avec patience, pâtes fraîches façonnées selon
              les traditions, antipasti généreux et desserts maison servis dans une atmosphère
              raffinée.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
