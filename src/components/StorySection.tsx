import { ResilientImage } from './ResilientImage';

const STORY_VALUES = [
  {
    index: '01',
    title: 'Authenticité italienne',
    description:
      'Des recettes transmises avec fidélité, respectueuses des équilibres simples et généreux de la cuisine d’Italie.',
  },
  {
    index: '02',
    title: 'Produits frais et sélectionnés',
    description:
      'Tomates mûries au soleil, fromages italiens de caractère, basilic parfumé et huile d’olive extra vierge.',
  },
  {
    index: '03',
    title: 'Préparation artisanale',
    description:
      'Une pâte à pizza travaillée chaque jour, des pâtes fraîches façonnées avec soin et des desserts préparés maison.',
  },
  {
    index: '04',
    title: 'Passion et savoir-faire',
    description:
      'L’exigence du geste juste en cuisine et le plaisir sincère d’accueillir chaque convive à table.',
  },
];

export function StorySection() {
  return (
    <section id="histoire" className="bg-[#F7F2E8] text-[#20201D] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Storytelling Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#B83A32] mb-3">
                Notre histoire
              </p>

              <h2
                className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#183D32] leading-[1.12] mb-6"
                style={{ textWrap: 'balance' }}
              >
                La cuisine italienne comme un voyage de saveurs et de partage
              </h2>

              <blockquote className="font-serif-display italic text-xl sm:text-2xl text-[#20201D] leading-relaxed mb-8 pb-8 border-b border-[#20201D]/12">
                « Chez Italiano Vero, nous croyons que la cuisine est bien plus qu&rsquo;un repas :
                c&rsquo;est un voyage. Inspirés par les traditions culinaires italiennes, nous
                mettons à l&rsquo;honneur les saveurs authentiques, les ingrédients soigneusement
                sélectionnés et le plaisir de partager un bon moment. »
              </blockquote>
            </div>

            {/* Four Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {STORY_VALUES.map((item) => (
                <div key={item.index} className="pt-4 border-t border-[#20201D]/12">
                  <div className="flex items-baseline gap-2.5 mb-2">
                    <span className="font-serif-display text-lg font-semibold text-[#B83A32] tabular-nums">
                      {item.index}.
                    </span>
                    <h3 className="font-serif-display text-xl font-semibold text-[#183D32]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#20201D]/80 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-sm overflow-hidden bg-[#E7DCC9] min-h-[380px] lg:min-h-full">
              <ResilientImage
                src="/src/assets/images/story_chef_preparation_1795709307807.jpg"
                alt="Préparation artisanale de pâtes fraîches à la main sur plan de travail en marbre"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#20201D]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-[#F7F2E8]">
                <p className="font-serif-display italic text-xl sm:text-2xl leading-snug">
                  Fatto a mano, chaque jour en cuisine
                </p>
                <p className="text-sm text-[#E7DCC9] mt-1">
                  Semoule fine, œufs frais et gestes hérités de la tradition italienne.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
