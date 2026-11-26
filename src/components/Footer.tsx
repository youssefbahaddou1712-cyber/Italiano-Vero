import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { ItalianLogo } from './ItalianLogo';

const QUICK_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#histoire', label: 'Notre histoire' },
  { href: '#specialites', label: 'Spécialités du chef' },
  { href: '#menu', label: 'Menu' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#reservation', label: 'Réservation' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Bonjour Italiano Vero, je souhaite obtenir des informations.',
  )}`;

  return (
    <footer className="bg-[#20201D] text-[#F7F2E8] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3">
            <a
              href="#accueil"
              aria-label="Italiano Vero — Retour en haut"
              className="inline-block"
            >
              <ItalianLogo variant="footer" />
            </a>
            <p className="font-serif-display italic text-lg text-[#E7DCC9]">
              {RESTAURANT_CONFIG.slogan}
            </p>
            <p className="text-sm text-[#E7DCC9]/75 leading-relaxed max-w-xs">
              Cuisine italienne authentique, pizzas artisanales, pâtes fraîches et accueil chaleureux
              à {RESTAURANT_CONFIG.city}.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E7DCC9]/70 mb-4">
              Navigation rapide
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F7F2E8]/85 hover:text-[#E7DCC9] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-2.5 text-sm">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E7DCC9]/70 mb-4">
              Coordonnées
            </h3>
            <p className="text-[#F7F2E8]/85">
              {RESTAURANT_CONFIG.city}, {RESTAURANT_CONFIG.country}
            </p>
            <p className="text-[#E7DCC9]/80">{RESTAURANT_CONFIG.address}</p>
            <p className="text-[#E7DCC9]/80 tabular-nums">{RESTAURANT_CONFIG.phoneDisplay}</p>
            <p className="text-[#E7DCC9]/80 break-all">{RESTAURANT_CONFIG.email}</p>
          </div>

          {/* Hours & Socials */}
          <div className="lg:col-span-2 space-y-4 text-sm">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E7DCC9]/70 mb-3">
                Horaires
              </h3>
              <p className="text-[#E7DCC9]/85 leading-relaxed">
                {RESTAURANT_CONFIG.hours[0].value}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E7DCC9]/70 mb-3">
                Réseaux &amp; WhatsApp
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Italiano Vero"
                  className="w-10 h-10 rounded-sm border border-white/15 flex items-center justify-center text-[#F7F2E8] hover:border-[#E7DCC9] hover:text-[#E7DCC9] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={RESTAURANT_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Italiano Vero"
                  className="w-10 h-10 rounded-sm border border-white/15 flex items-center justify-center text-[#F7F2E8] hover:border-[#E7DCC9] hover:text-[#E7DCC9] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={RESTAURANT_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Italiano Vero"
                  className="w-10 h-10 rounded-sm border border-white/15 flex items-center justify-center text-[#F7F2E8] hover:border-[#E7DCC9] hover:text-[#E7DCC9] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E7DCC9]/65">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_CONFIG.name} · {RESTAURANT_CONFIG.city},{' '}
            {RESTAURANT_CONFIG.country}. Tous droits réservés.
          </p>
          <p className="italic font-serif-display text-sm text-[#E7DCC9]/80">
            {RESTAURANT_CONFIG.slogan}
          </p>
        </div>
      </div>
    </footer>
  );
}
