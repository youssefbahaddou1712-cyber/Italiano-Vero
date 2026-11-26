import { MessageCircle } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export function WhatsAppFloatingButton() {
  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Bonjour Italiano Vero, je souhaite réserver une table ou obtenir des informations.',
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Italiano Vero sur WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center justify-center gap-2.5 h-11 w-11 sm:w-auto sm:h-12 sm:px-5 rounded-full sm:rounded-sm bg-[#183D32] text-[#F7F2E8] border border-[#F7F2E8]/20 shadow-lg hover:bg-[#122F26] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83A32]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
