export interface GalleryItem {
  id: string;
  theme: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-pizzas',
    theme: 'Pizzas italiennes',
    title: 'La cuisson au four',
    caption: 'Pâte maturée lentement, bord alvéolé et mozzarella fondante à la sortie du four.',
    image: '/src/assets/images/chef_artisan_pizza_1795709306179.jpg',
    alt: 'Pizza italienne artisanale sortie du four avec feuilles de basilic',
    featured: true,
  },
  {
    id: 'gal-pates',
    theme: 'Pâtes fraîches',
    title: 'Savoir-faire al dente',
    caption: 'Pâtes fraîches préparées chaque jour et nappées de sauces traditionnelles.',
    image: '/src/assets/images/chef_fresh_pasta_1795709306249.jpg',
    alt: 'Assiette de pâtes fraîches carbonara servies dans une assiette en céramique',
  },
  {
    id: 'gal-desserts',
    theme: 'Desserts traditionnels',
    title: 'La dolce vita sucrée',
    caption: 'Tiramisù della Casa au cacao et cannoli siciliens garnis de ricotta et pistaches.',
    image: '/src/assets/images/dessert_tiramisu_cannoli_1795709309253.jpg',
    alt: 'Tiramisù et cannoli siciliens servis sur une nappe en lin',
  },
  {
    id: 'gal-interieur',
    theme: 'Intérieur du restaurant',
    title: 'Architecture & chaleur',
    caption: 'Banquettes vert profond, arches lumineuses et tables en travertin pour une atmosphère feutrée.',
    image: '/src/assets/images/gallery_restaurant_interior_1795709308942.jpg',
    alt: 'Salle intérieure raffinée du restaurant Italiano Vero avec arches et banquettes vertes',
    featured: true,
  },
  {
    id: 'gal-ambiance',
    theme: 'Ambiance des tables',
    title: 'Convivialité à la chandelle',
    caption: 'Une table dressée pour partager antipasti, pizzas et pâtes dans une lumière chaleureuse.',
    image: '/src/assets/images/hero_italian_dining_1795709305448.jpg',
    alt: 'Table dressée à la bougie avec pizza, pâtes et burrata',
  },
  {
    id: 'gal-preparation',
    theme: 'Préparation des plats par le chef',
    title: 'Le geste du chef',
    caption: 'Travail artisanal de la pâte sur marbre avec semoule dorée et ingrédients frais.',
    image: '/src/assets/images/story_chef_preparation_1795709307807.jpg',
    alt: 'Chef italien façonnant des pâtes fraîches sur un plan de travail en marbre',
  },
];
