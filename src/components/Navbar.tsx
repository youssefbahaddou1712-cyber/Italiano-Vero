import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

const DESKTOP_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#histoire', label: 'Notre histoire' },
  { href: '#menu', label: 'Menu' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#contact', label: 'Contact' },
];

const MOBILE_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#histoire', label: 'Notre histoire' },
  { href: '#menu', label: 'Menu' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#reservation', label: 'Réservation' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F2E8]/95 backdrop-blur-md border-b border-[#20201D]/10 text-[#20201D]'
          : 'bg-[#20201D]/35 backdrop-blur-sm border-b border-white/10 text-[#F7F2E8]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#accueil"
          className="font-serif-display text-xl md:text-2xl font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83A32]"
        >
          {RESTAURANT_CONFIG.name}
        </a>

        {/* Zone 2: Concise single-line text links */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7">
          {DESKTOP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 relative py-1 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#B83A32] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83A32] ${
                scrolled
                  ? 'text-[#20201D]/85 hover:text-[#183D32]'
                  : 'text-[#F7F2E8]/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservation"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-sm bg-[#B83A32] text-[#F7F2E8] hover:bg-[#9E2E27] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F2E8]"
          >
            Réserver une table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83A32] ${
              scrolled
                ? 'text-[#20201D] hover:bg-[#E7DCC9]/60'
                : 'text-[#F7F2E8] hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#F7F2E8] text-[#20201D] border-t border-[#20201D]/10 px-6 py-6 shadow-lg"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col divide-y divide-[#20201D]/10">
            {MOBILE_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-base font-medium text-[#20201D] hover:text-[#B83A32] transition-colors flex items-center justify-between min-h-[44px]"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
          <div className="pt-5">
            <a
              href="#reservation"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium rounded-sm bg-[#183D32] text-[#F7F2E8] hover:bg-[#122F26] transition-colors min-h-[44px]"
            >
              Réserver une table
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
