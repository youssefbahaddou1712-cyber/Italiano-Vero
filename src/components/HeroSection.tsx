import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { ResilientImage } from './ResilientImage';

const HERO_WORDS = ['L\u2019Italie', 'dans', 'toute', 'son', 'authenticité'];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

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
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base tracking-wide text-[#E7DCC9] mb-4 font-medium"
            >
              <span className="italic font-serif-display text-lg sm:text-xl text-[#F7F2E8]">
                {RESTAURANT_CONFIG.slogan}
              </span>
              <span className="mx-2.5 text-[#E7DCC9]/60" aria-hidden="true">
                ·
              </span>
              <span>
                {RESTAURANT_CONFIG.city}, {RESTAURANT_CONFIG.country}
              </span>
            </motion.p>

            <h1
              className="font-serif-display font-semibold tracking-tight text-[#F7F2E8] leading-[1.06] mb-5"
              style={{
                fontSize: 'clamp(2.5rem, 5.2vw, 4.35rem)',
                textWrap: 'balance',
              }}
            >
              {HERO_WORDS.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.1 + idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block mr-[0.26em] last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#F7F2E8]/90 leading-relaxed max-w-2xl mb-8"
            >
              Des ingrédients frais, des recettes traditionnelles et une passion pour la cuisine
              italienne.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4"
            >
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
            </motion.div>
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
