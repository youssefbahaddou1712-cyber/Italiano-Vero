export interface RestaurantConfig {
  name: string;
  slogan: string;
  city: string;
  country: string;
  address: string;
  addressCompleted: boolean;
  defaultMapsQuery: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappConfigured: boolean;
  email: string;
  hours: {
    label: string;
    value: string;
  }[];
  social: {
    instagram: string;
    facebook: string;
  };
}

/**
 * Configuration centralisée d'Italiano Vero.
 * Modifiez ces champs avec les coordonnées définitives du restaurant à Casablanca.
 */
export const RESTAURANT_CONFIG: RestaurantConfig = {
  name: 'ITALIANO VERO',
  slogan: "Il vero gusto d'Italia.",
  city: 'Casablanca',
  country: 'Maroc',
  address: 'Adresse à compléter — Casablanca, Maroc',
  addressCompleted: false,
  defaultMapsQuery: 'Casablanca, Maroc',
  phoneDisplay: 'Numéro de téléphone à compléter',
  phoneHref: 'tel:+212522000000',
  whatsappNumber: '212600000000',
  whatsappConfigured: false,
  email: 'contact@italianovero-casablanca.ma (à compléter)',
  hours: [
    {
      label: 'Horaires d’ouverture',
      value: 'À compléter — Déjeuner & Dîner',
    },
    {
      label: 'Service continu / Soirée',
      value: 'À compléter selon la saison',
    },
  ],
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
};
