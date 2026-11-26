import { useState, useMemo } from 'react';
import { Info } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategory } from '../data/menuData';
import { ResilientImage } from './ResilientImage';
import { MenuCarousel } from './MenuCarousel';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'ALL'>('ALL');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'ALL') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const groupedByCategory = useMemo(() => {
    if (activeCategory !== 'ALL') {
      return [{ category: activeCategory, items: filteredItems }];
    }
    const order: MenuCategory[] = ['ANTIPASTI', 'PIZZA', 'PASTA', 'DESSERTS', 'BOISSONS'];
    return order.map((category) => ({
      category,
      items: MENU_ITEMS.filter((item) => item.category === category),
    }));
  }, [activeCategory, filteredItems]);

  const handleCarouselCategorySelect = (category: MenuCategory) => {
    setActiveCategory(category);
    const tabsEl = document.getElementById('menu-filter-tabs');
    if (tabsEl) {
      tabsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="menu" className="bg-[#F7F2E8] text-[#20201D] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#B83A32] mb-3">
            La carte gastronomique
          </p>
          <h2
            className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#183D32] leading-[1.12] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Nos recettes italiennes, de l&rsquo;antipasto au dessert
          </h2>
          <p className="text-base text-[#20201D]/80 leading-relaxed">
            Parcourez notre carte par catégorie et laissez-vous guider par les classiques
            d&rsquo;Italie préparés avec des ingrédients choisis.
          </p>
        </div>

        {/* 5-Dish Interactive Carousel */}
        <MenuCarousel onSelectCategory={handleCarouselCategorySelect} />

        {/* Indicative Pricing Notice */}
        <div
          role="note"
          className="flex items-start gap-3 bg-[#E7DCC9]/65 border border-[#20201D]/12 rounded-sm px-4 py-3.5 mb-8 text-sm text-[#20201D]/85"
        >
          <Info className="w-4 h-4 text-[#183D32] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-[#20201D]">Tarifs indicatifs (exemples) :</strong>{' '}
            Les prix affichés en dirhams marocains (MAD) sont des exemples modifiables et ne
            constituent pas la grille tarifaire définitive du restaurant.
          </p>
        </div>

        {/* Interactive Category Filters */}
        <div
          id="menu-filter-tabs"
          role="tablist"
          aria-label="Filtrer le menu par catégorie"
          className="flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-[#20201D]/12 scroll-mt-24"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32] ${
                  isActive
                    ? 'bg-[#183D32] text-[#F7F2E8]'
                    : 'bg-[#E7DCC9]/55 text-[#20201D] hover:bg-[#E7DCC9]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Menu Groups */}
        <div className="space-y-14">
          {groupedByCategory.map((group) => (
            <div key={group.category}>
              <div className="flex items-baseline justify-between gap-4 pb-3 mb-7 border-b border-[#20201D]/12">
                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#183D32]">
                  {group.category}
                </h3>
                <span className="text-xs sm:text-sm text-[#20201D]/65 tabular-nums">
                  {group.items.length} {group.items.length > 1 ? 'propositions' : 'proposition'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9">
                {group.items.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col bg-white/60 border border-[#20201D]/10 rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#E7DCC9]">
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackLabel={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-baseline justify-between gap-3 mb-1.5">
                          <h4 className="font-serif-display text-2xl font-semibold text-[#20201D] leading-snug">
                            {item.name}
                          </h4>
                          <span className="text-sm font-semibold text-[#B83A32] tabular-nums whitespace-nowrap shrink-0">
                            {item.indicativePriceMad} MAD
                          </span>
                        </div>

                        {item.subtitle && (
                          <p className="text-xs text-[#183D32]/80 font-medium mb-2.5">
                            {item.category}
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span className="italic">{item.subtitle}</span>
                          </p>
                        )}

                        <p className="text-sm text-[#20201D]/78 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <p className="text-xs text-[#20201D]/55 pt-3 border-t border-[#20201D]/8">
                        Tarif indicatif à titre d&rsquo;exemple
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
