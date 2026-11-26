import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  Instagram,
  Facebook,
  Navigation,
} from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

const CASABLANCA_PRESETS = [
  'Casablanca, Maroc',
  'Quartier Racine, Casablanca, Maroc',
  'Corniche Ain Diab, Casablanca, Maroc',
  'Boulevard d’Anfa, Casablanca, Maroc',
];

export function ContactSection() {
  const [mapAddressInput, setMapAddressInput] = useState(RESTAURANT_CONFIG.defaultMapsQuery);
  const [activeMapQuery, setActiveMapQuery] = useState(RESTAURANT_CONFIG.defaultMapsQuery);

  const encodedQuery = encodeURIComponent(activeMapQuery);
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;
  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Bonjour Italiano Vero, je souhaite obtenir des renseignements ou réserver une table.',
  )}`;

  const handleSelectPreset = (preset: string) => {
    setMapAddressInput(preset);
    setActiveMapQuery(preset);
  };

  return (
    <section id="contact" className="bg-[#F7F2E8] text-[#20201D] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#B83A32] mb-3">
            Contact &amp; Accès
          </p>
          <h2
            className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#183D32] leading-[1.12] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Nous trouver à Casablanca
          </h2>
          <p className="text-base text-[#20201D]/80 leading-relaxed">
            Retrouvez les coordonnées d&rsquo;Italiano Vero et visualisez l&rsquo;emplacement sur
            Google Maps avec une adresse configurable selon votre quartier à Casablanca.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 bg-[#E7DCC9]/45 border border-[#20201D]/12 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <p className="font-serif-display text-2xl font-semibold text-[#183D32]">
                  {RESTAURANT_CONFIG.name}
                </p>
                <p className="text-sm text-[#20201D]/75 mt-0.5">
                  {RESTAURANT_CONFIG.city}, {RESTAURANT_CONFIG.country}
                </p>
              </div>

              <dl className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B83A32] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#20201D]">Adresse</dt>
                    <dd className="text-[#20201D]/80 mt-0.5">{RESTAURANT_CONFIG.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B83A32] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#20201D]">Téléphone</dt>
                    <dd className="text-[#20201D]/80 mt-0.5 tabular-nums">
                      {RESTAURANT_CONFIG.phoneDisplay}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B83A32] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#20201D]">E-mail</dt>
                    <dd className="text-[#20201D]/80 mt-0.5 break-all">{RESTAURANT_CONFIG.email}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B83A32] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#20201D]">Horaires</dt>
                    <dd className="text-[#20201D]/80 mt-0.5 space-y-1">
                      {RESTAURANT_CONFIG.hours.map((h) => (
                        <div key={h.label}>
                          <span>{h.label} : </span>
                          <span>{h.value}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Direct Action Buttons & Socials */}
            <div className="space-y-4 pt-6 border-t border-[#20201D]/12">
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-sm bg-[#183D32] text-[#F7F2E8] hover:bg-[#122F26] transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={RESTAURANT_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-sm bg-[#B83A32] text-[#F7F2E8] hover:bg-[#9E2E27] transition-colors min-h-[44px]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Appeler</span>
                </a>
              </div>

              <div className="flex items-center gap-5 pt-2 text-sm">
                <a
                  href={RESTAURANT_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#20201D]/85 hover:text-[#B83A32] transition-colors font-medium"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>Instagram</span>
                </a>

                <a
                  href={RESTAURANT_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#20201D]/85 hover:text-[#B83A32] transition-colors font-medium"
                >
                  <Facebook className="w-4 h-4" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Configurable Google Maps Column */}
          <div className="lg:col-span-7 flex flex-col bg-white border border-[#20201D]/12 rounded-sm overflow-hidden">
            {/* Address Configurator Toolbar */}
            <div className="p-4 sm:p-5 bg-[#E7DCC9]/30 border-b border-[#20201D]/10 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <label htmlFor="map-address-input" className="sr-only">
                  Adresse configurable sur Google Maps
                </label>
                <input
                  id="map-address-input"
                  type="text"
                  value={mapAddressInput}
                  onChange={(e) => setMapAddressInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && mapAddressInput.trim()) {
                      e.preventDefault();
                      setActiveMapQuery(mapAddressInput.trim());
                    }
                  }}
                  placeholder="Saisir l'adresse exacte à Casablanca..."
                  className="flex-1 px-3 py-2 text-sm bg-white border border-[#20201D]/20 rounded-sm focus:outline-none focus:border-[#183D32]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (mapAddressInput.trim()) {
                      setActiveMapQuery(mapAddressInput.trim());
                    }
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-sm bg-[#183D32] text-[#F7F2E8] hover:bg-[#122F26] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                >
                  Afficher sur la carte
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[#20201D]/65 mr-1">Exemples Casablanca :</span>
                  {CASABLANCA_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`px-2.5 py-1 rounded-sm transition-colors cursor-pointer ${
                        activeMapQuery === preset
                          ? 'bg-[#183D32] text-[#F7F2E8]'
                          : 'bg-[#E7DCC9]/65 text-[#20201D]/80 hover:bg-[#E7DCC9]'
                      }`}
                    >
                      {preset.replace(', Maroc', '')}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#B83A32] hover:underline whitespace-nowrap"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Itinéraire</span>
                  </a>
                  <a
                    href={mapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#183D32] hover:text-[#B83A32] transition-colors whitespace-nowrap"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Map Viewport with Graceful Underlying Card */}
            <div className="relative flex-1 min-h-[380px] bg-[#E7DCC9]/45">
              {/* Fallback info layer behind the iframe in case embedded frames are restricted */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#20201D]">
                <MapPin className="w-8 h-8 text-[#B83A32] mb-2" aria-hidden="true" />
                <p className="font-serif-display text-2xl font-semibold text-[#183D32]">
                  {RESTAURANT_CONFIG.name}
                </p>
                <p className="text-sm text-[#20201D]/75 mt-1 mb-4 max-w-sm">{activeMapQuery}</p>
                <a
                  href={mapsExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-sm bg-[#183D32] text-[#F7F2E8] hover:bg-[#122F26] transition-colors"
                >
                  <span>Ouvrir dans Google Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <iframe
                key={activeMapQuery}
                title={`Carte Google Maps — ${activeMapQuery}`}
                src={mapsEmbedUrl}
                className="relative z-10 w-full h-full min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
