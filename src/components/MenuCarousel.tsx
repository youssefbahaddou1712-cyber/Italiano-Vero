import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { MenuCategory } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface CarouselSlide {
  id: string;
  category: MenuCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  indicativePriceMad: number;
  image: string;
  imageAlt: string;
}

const MENU_CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'slide-pizza',
    category: 'PIZZA',
    categoryLabel: 'Pizza',
    title: 'Pizza Margherita Artisanale',
    subtitle: 'Forno · Pâte maturée',
    description:
      'Sauce tomate San Marzano, mozzarella fior di latte fondante, feuilles de basilic frais et huile d’olive extra vierge sur pâte dorée au four.',
    indicativePriceMad: 95,
    image: '/src/assets/images/chef_artisan_pizza_1795709306179.jpg',
    imageAlt: 'Pizza Margherita artisanale fraîchement sortie du four',
  },
  {
    id: 'slide-spaghetti',
    category: 'PASTA',
    categoryLabel: 'Pasta',
    title: 'Spaghetti Carbonara',
    subtitle: 'Ricetta Romana',
    description:
      'Spaghetti cuits al dente liés d’une crème soyeuse aux jaunes d’œufs, Pecorino Romano affiné, poivre noir concassé et éclats croustillants.',
    indicativePriceMad: 125,
    image: '/src/assets/images/chef_fresh_pasta_1795709306249.jpg',
    imageAlt: 'Spaghetti Carbonara servis dans un bol en céramique artisanale',
  },
  {
    id: 'slide-burrata',
    category: 'ANTIPASTI',
    categoryLabel: 'Antipasti',
    title: 'Burrata e Pomodorini',
    subtitle: 'Puglia · Freschezza',
    description:
      'Burrata crémeuse servie avec tomates cerises colorées, basilic du jardin, fleur de sel et réduction balsamique vieillie.',
    indicativePriceMad: 115,
    image: '/src/assets/images/chef_burrata_fresca_1795709306465.jpg',
    imageAlt: 'Burrata crémeuse accompagnée de tomates cerises et basilic',
  },
  {
    id: 'slide-lasagna',
    category: 'PASTA',
    categoryLabel: 'Pasta',
    title: 'Lasagna della Casa',
    subtitle: 'Al Forno · Fatto in casa',
    description:
      'Feuilles de pâtes fraîches superposées avec un ragù mijoté longuement, béchamel légère et mozzarella gratinée en plat en terre cuite.',
    indicativePriceMad: 135,
    image: '/src/assets/images/pasta_lasagna_ravioli_1795709308583.jpg',
    imageAlt: 'Lasagna della Casa dorée au four servie avec raviolis maison',
  },
  {
    id: 'slide-tiramisu',
    category: 'DESSERTS',
    categoryLabel: 'Desserts',
    title: 'Tiramisù & Cannoli Siciliani',
    subtitle: 'Dolci della Casa',
    description:
      'Biscuits imbibés d’espresso italien, crème mascarpone aérienne au cacao amer et cannoli croustillants garnis à la ricotta et pistache.',
    indicativePriceMad: 70,
    image: '/src/assets/images/dessert_tiramisu_cannoli_1795709309253.jpg',
    imageAlt: 'Tiramisù della Casa au cacao et cannoli siciliens aux pistaches',
  },
];

interface MenuCarouselProps {
  onSelectCategory?: (category: MenuCategory) => void;
}

export function MenuCarousel({ onSelectCategory }: MenuCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % MENU_CAROUSEL_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + MENU_CAROUSEL_SLIDES.length) % MENU_CAROUSEL_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = window.setInterval(nextSlide, 5000);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, nextSlide]);

  const activeSlide = MENU_CAROUSEL_SLIDES[activeIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Aperçu des plats du menu"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
      }}
      tabIndex={0}
      className="mb-12 bg-[#20201D] text-[#F7F2E8] rounded-sm overflow-hidden border border-[#20201D]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183D32]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Main Image Viewport */}
        <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] bg-black overflow-hidden">
          {MENU_CAROUSEL_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              aria-hidden={idx !== activeIndex}
              className={`absolute inset-0 transition-opacity duration-500 ${
                idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <ResilientImage
                src={slide.image}
                alt={slide.imageAlt}
                fallbackLabel={slide.title}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Subtle gradient for arrow legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 bg-gradient-to-t from-[#20201D]/60 via-transparent to-transparent pointer-events-none"
          />

          {/* Prev / Next Navigation Buttons */}
          <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Plat précédent"
              className="w-11 h-11 rounded-sm bg-[#20201D]/80 text-[#F7F2E8] hover:bg-[#183D32] transition-colors flex items-center justify-center cursor-pointer border border-white/15"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Plat suivant"
              className="w-11 h-11 rounded-sm bg-[#20201D]/80 text-[#F7F2E8] hover:bg-[#183D32] transition-colors flex items-center justify-center cursor-pointer border border-white/15"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'Mettre le carrousel en pause' : 'Relancer le carrousel'}
              className="w-11 h-11 rounded-sm bg-[#20201D]/80 text-[#F7F2E8] hover:bg-[#183D32] transition-colors flex items-center justify-center cursor-pointer border border-white/15"
            >
              {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Slide Editorial Details */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#183D32] text-[#F7F2E8]">
          <div>
            <div className="flex items-center justify-between gap-4 text-xs text-[#E7DCC9]/85 mb-5">
              <span>
                {activeSlide.categoryLabel}
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="italic">{activeSlide.subtitle}</span>
              </span>
              <span className="tabular-nums font-medium text-[#F7F2E8]">
                0{activeIndex + 1} / 0{MENU_CAROUSEL_SLIDES.length}
              </span>
            </div>

            <h3
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#F7F2E8] leading-[1.12] mb-4"
              style={{ textWrap: 'balance' }}
            >
              {activeSlide.title}
            </h3>

            <p className="text-sm sm:text-base text-[#E7DCC9]/90 leading-relaxed mb-6">
              {activeSlide.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#F7F2E8]/15 mb-6">
              <div>
                <p className="text-xs text-[#E7DCC9]/75">Tarif indicatif (exemple)</p>
                <p className="font-serif-display text-2xl font-semibold text-[#F7F2E8] tabular-nums">
                  {activeSlide.indicativePriceMad} MAD
                </p>
              </div>

              {onSelectCategory && (
                <button
                  type="button"
                  onClick={() => onSelectCategory(activeSlide.category)}
                  className="px-4 py-2.5 text-sm font-medium rounded-sm bg-[#B83A32] text-[#F7F2E8] hover:bg-[#9E2E27] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                >
                  Voir la catégorie {activeSlide.categoryLabel}
                </button>
              )}
            </div>
          </div>

          {/* 5 Thumbnail Selectors */}
          <div>
            <p className="text-xs text-[#E7DCC9]/75 mb-2.5">Sélectionner un plat</p>
            <div className="grid grid-cols-5 gap-2">
              {MENU_CAROUSEL_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Afficher ${slide.title}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`group relative aspect-[4/3] rounded-sm overflow-hidden cursor-pointer border transition-all ${
                      isSelected
                        ? 'border-[#F7F2E8] ring-1 ring-[#F7F2E8]'
                        : 'border-white/15 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
