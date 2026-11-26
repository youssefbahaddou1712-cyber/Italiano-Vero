export type MenuCategory = 'ANTIPASTI' | 'PIZZA' | 'PASTA' | 'DESSERTS' | 'BOISSONS';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  subtitle?: string;
  description: string;
  /** Prix indicatif modifiable en MAD, présenté à titre d'exemple */
  indicativePriceMad: number;
  image: string;
  imageAlt: string;
}

export const MENU_CATEGORIES: { id: MenuCategory | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'Toute la carte' },
  { id: 'ANTIPASTI', label: 'Antipasti' },
  { id: 'PIZZA', label: 'Pizza' },
  { id: 'PASTA', label: 'Pasta' },
  { id: 'DESSERTS', label: 'Desserts' },
  { id: 'BOISSONS', label: 'Boissons' },
];

const IMG_ANTIPASTI = '/src/assets/images/antipasti_carpaccio_bruschetta_1795709309207.jpg';
const IMG_BURRATA = '/src/assets/images/chef_burrata_fresca_1795709306465.jpg';
const IMG_PIZZA = '/src/assets/images/chef_artisan_pizza_1795709306179.jpg';
const IMG_HERO_DINING = '/src/assets/images/hero_italian_dining_1795709305448.jpg';
const IMG_PASTA_CARBONARA = '/src/assets/images/chef_fresh_pasta_1795709306249.jpg';
const IMG_PASTA_LASAGNA = '/src/assets/images/pasta_lasagna_ravioli_1795709308583.jpg';
const IMG_DESSERT = '/src/assets/images/dessert_tiramisu_cannoli_1795709309253.jpg';
const IMG_DRINKS = '/src/assets/images/drink_italian_espresso_soda_1795709309821.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // ANTIPASTI
  {
    id: 'bruschetta-italiana',
    category: 'ANTIPASTI',
    name: 'Bruschetta Italiana',
    subtitle: 'Classico',
    description:
      "Pain rustique grillé frotté à l'ail, dés de tomates mûres, basilic frais et filet d'huile d'olive extra vierge.",
    indicativePriceMad: 65,
    image: IMG_ANTIPASTI,
    imageAlt: 'Bruschetta Italiana garnie de tomates fraîches et basilic',
  },
  {
    id: 'burrata-e-pomodorini',
    category: 'ANTIPASTI',
    name: 'Burrata e Pomodorini',
    subtitle: 'Puglia',
    description:
      'Burrata crémeuse servie avec tomates cerises confites et fraîches, pesto de basilic maison et réduction balsamique.',
    indicativePriceMad: 115,
    image: IMG_BURRATA,
    imageAlt: 'Burrata crémeuse accompagnée de tomates cerises et basilic',
  },
  {
    id: 'caprese',
    category: 'ANTIPASTI',
    name: 'Caprese',
    subtitle: 'Fior di Latte',
    description:
      "Tranches de mozzarella fraîche et tomates de saison parfumées à l'origan sauvage et à l'huile d'olive pressée à froid.",
    indicativePriceMad: 85,
    image: IMG_BURRATA,
    imageAlt: 'Salade Caprese à la mozzarella fraîche et tomates',
  },
  {
    id: 'carpaccio-di-manzo',
    category: 'ANTIPASTI',
    name: 'Carpaccio di Manzo',
    subtitle: 'Parmigiano 24 mesi',
    description:
      'Fines tranches de bœuf tendre marinées au citron, roquette poivrée, copeaux de parmesan affiné et câpres.',
    indicativePriceMad: 120,
    image: IMG_ANTIPASTI,
    imageAlt: 'Carpaccio di Manzo aux copeaux de parmesan et roquette',
  },

  // PIZZA
  {
    id: 'pizza-margherita',
    category: 'PIZZA',
    name: 'Margherita',
    subtitle: 'Tradizione Napoletana',
    description:
      "Sauce tomate San Marzano, mozzarella fior di latte fondante, feuilles de basilic frais et touche d'huile d'olive.",
    indicativePriceMad: 95,
    image: IMG_PIZZA,
    imageAlt: 'Pizza Margherita artisanale sortie du four',
  },
  {
    id: 'pizza-regina',
    category: 'PIZZA',
    name: 'Regina',
    subtitle: 'Forno a Legna',
    description:
      'Base tomate italienne, mozzarella généreuse, champignons frais sautés, jambon de dinde italien et origan.',
    indicativePriceMad: 115,
    image: IMG_PIZZA,
    imageAlt: 'Pizza Regina dorée aux champignons et mozzarella',
  },
  {
    id: 'pizza-quattro-formaggi',
    category: 'PIZZA',
    name: 'Quattro Formaggi',
    subtitle: 'Bianca',
    description:
      'Harmonie onctueuse de mozzarella fior di latte, gorgonzola doux, taleggio et parmesan affiné sur pâte fine.',
    indicativePriceMad: 125,
    image: IMG_HERO_DINING,
    imageAlt: 'Pizza Quattro Formaggi aux quatre fromages italiens',
  },
  {
    id: 'pizza-diavola',
    category: 'PIZZA',
    name: 'Diavola',
    subtitle: 'Piccante',
    description:
      'Sauce tomate relevée, mozzarella, salami piquant italien et huile infusée au piment de Calabre.',
    indicativePriceMad: 120,
    image: IMG_PIZZA,
    imageAlt: 'Pizza Diavola relevée au salami piquant',
  },
  {
    id: 'pizza-parma-e-rucola',
    category: 'PIZZA',
    name: 'Parma e Rucola',
    subtitle: 'Speciale',
    description:
      'Base tomate, mozzarella, fines tranches de bresaola ou jambon affiné ajoutées après cuisson, roquette fraîche et parmesan.',
    indicativePriceMad: 135,
    image: IMG_HERO_DINING,
    imageAlt: 'Pizza Parma e Rucola garnie de roquette fraîche et copeaux de parmesan',
  },
  {
    id: 'pizza-burrata-speciale',
    category: 'PIZZA',
    name: 'Burrata Speciale',
    subtitle: 'Fatto a Mano',
    description:
      'Pâte maturée lentement, sauce tomate parfumée, tomates cerises rôties et burrata entière déposée au moment du service.',
    indicativePriceMad: 145,
    image: IMG_PIZZA,
    imageAlt: 'Pizza Burrata Speciale garnie d’une burrata crémeuse au centre',
  },

  // PASTA
  {
    id: 'spaghetti-carbonara',
    category: 'PASTA',
    name: 'Spaghetti Carbonara',
    subtitle: 'Ricetta Romana',
    description:
      'Spaghetti al dente nappés d’une émulsion crémeuse aux jaunes d’œufs, Pecorino Romano, poivre noir concassé et charcuterie croustillante.',
    indicativePriceMad: 125,
    image: IMG_PASTA_CARBONARA,
    imageAlt: 'Spaghetti Carbonara préparés selon la tradition romaine',
  },
  {
    id: 'penne-arrabbiata',
    category: 'PASTA',
    name: 'Penne Arrabbiata',
    subtitle: 'Piccante',
    description:
      "Penne rigate enrobées d'une sauce tomate mijotée à l'ail doré, piment rouge doux et persil plat ciselé.",
    indicativePriceMad: 105,
    image: IMG_PASTA_CARBONARA,
    imageAlt: 'Penne Arrabbiata à la sauce tomate épicée et basilic',
  },
  {
    id: 'tagliatelle-alfredo',
    category: 'PASTA',
    name: 'Tagliatelle Alfredo',
    subtitle: 'Fatto in Casa',
    description:
      'Rubans de pâtes fraîches maison liés au beurre de baratte et Parmigiano Reggiano affiné pour une texture soyeuse.',
    indicativePriceMad: 120,
    image: IMG_PASTA_CARBONARA,
    imageAlt: 'Tagliatelle Alfredo crémeuses au parmesan',
  },
  {
    id: 'lasagna-della-casa',
    category: 'PASTA',
    name: 'Lasagna della Casa',
    subtitle: 'Al Forno',
    description:
      'Feuilles de pâtes fraîches superposées avec ragù mijoté longuement, béchamel légère et mozzarella gratinée au four.',
    indicativePriceMad: 135,
    image: IMG_PASTA_LASAGNA,
    imageAlt: 'Lasagna della Casa gratinée servie en plat en terre cuite',
  },
  {
    id: 'ravioli-ricotta-spinaci',
    category: 'PASTA',
    name: 'Ravioli Ricotta e Spinaci',
    subtitle: 'Burro e Salvia',
    description:
      'Raviolis artisanaux farcis à la ricotta fraîche et aux épinards tendres, glacés au beurre noisette et sauge.',
    indicativePriceMad: 130,
    image: IMG_PASTA_LASAGNA,
    imageAlt: 'Ravioli Ricotta e Spinaci nappés de beurre à la sauge',
  },

  // DESSERTS
  {
    id: 'tiramisu-della-casa',
    category: 'DESSERTS',
    name: 'Tiramisù della Casa',
    subtitle: 'Ricetta Originale',
    description:
      'Biscuits cuillère imbibés d’espresso italien, mousse aérienne au mascarpone et voile de cacao amer.',
    indicativePriceMad: 70,
    image: IMG_DESSERT,
    imageAlt: 'Tiramisù della Casa saupoudré de cacao',
  },
  {
    id: 'panna-cotta',
    category: 'DESSERTS',
    name: 'Panna Cotta',
    subtitle: 'Vaniglia & Frutti Rossi',
    description:
      'Crème cuite infusée à la gousse de vanille, texture fondante servie avec un coulis acidulé de fruits rouges.',
    indicativePriceMad: 65,
    image: IMG_DESSERT,
    imageAlt: 'Panna Cotta onctueuse à la vanille',
  },
  {
    id: 'cannoli-siciliani',
    category: 'DESSERTS',
    name: 'Cannoli Siciliani',
    subtitle: 'Pistacchio',
    description:
      'Coques dorées et croustillantes garnies à la minute d’une crème de ricotta sucrée et éclats de pistaches.',
    indicativePriceMad: 75,
    image: IMG_DESSERT,
    imageAlt: 'Cannoli Siciliani garnis de ricotta et éclats de pistache',
  },
  {
    id: 'gelato-italiano',
    category: 'DESSERTS',
    name: 'Gelato Italiano',
    subtitle: 'Artigianale',
    description:
      'Sélection de glaces artisanales turbinées selon la tradition italienne : pistache, stracciatella, vanille ou citron.',
    indicativePriceMad: 60,
    image: IMG_DESSERT,
    imageAlt: 'Gelato Italiano artisanal servi en coupe',
  },

  // BOISSONS
  {
    id: 'italian-soda',
    category: 'BOISSONS',
    name: 'Italian Soda',
    subtitle: 'Arancia Rossa / Limone',
    description:
      'Boisson pétillante rafraîchissante aux agrumes italiens (orange sanguine ou citron de Sicile) et romarin frais.',
    indicativePriceMad: 45,
    image: IMG_DRINKS,
    imageAlt: "Italian Soda à l'orange sanguine et romarin frais",
  },
  {
    id: 'jus-frais',
    category: 'BOISSONS',
    name: 'Jus frais',
    subtitle: 'Saison',
    description:
      'Jus pressés minute à base de fruits frais du marché : orange, citronnade maison ou mélange méditerranéen.',
    indicativePriceMad: 40,
    image: IMG_DRINKS,
    imageAlt: 'Jus frais pressé servi bien frais',
  },
  {
    id: 'eau-minerale',
    category: 'BOISSONS',
    name: 'Eau minérale',
    subtitle: 'Plate ou Pétillante',
    description:
      'Eau minérale naturelle plate ou finement gazeuse servie fraîche en bouteille de verre.',
    indicativePriceMad: 25,
    image: IMG_DRINKS,
    imageAlt: "Bouteille d'eau minérale servie à table",
  },
  {
    id: 'cafe-italien',
    category: 'BOISSONS',
    name: 'Café italien',
    subtitle: 'Espresso / Cappuccino',
    description:
      'Espresso serré à la crema veloutée, macchiato ou cappuccino préparé avec une mouture italienne torréfiée.',
    indicativePriceMad: 30,
    image: IMG_DRINKS,
    imageAlt: 'Tasse de café espresso italien à la crema dorée',
  },
];
