import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/galleryData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % GALLERY_ITEMS.length;
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <section id="galerie" className="bg-[#E7DCC9]/45 text-[#20201D] py-20 md:py-28 border-t border-[#20201D]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#B83A32] mb-3">
              Galerie
            </p>
            <h2
              className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#183D32] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              L&rsquo;atmosphère et les assiettes d&rsquo;Italiano Vero
            </h2>
          </div>
          <p className="text-sm text-[#20201D]/75 max-w-sm">
            Cliquez sur une photographie pour l&rsquo;agrandir et découvrir les détails de notre
            table.
          </p>
        </div>

        {/* Modern Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative text-left rounded-sm overflow-hidden bg-[#20201D] aspect-[4/3] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183D32]"
            >
              <ResilientImage
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#20201D]/85 via-[#20201D]/25 to-transparent transition-opacity duration-200"
              />
              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-sm bg-[#20201D]/60 text-[#F7F2E8] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-5 text-[#F7F2E8]">
                <p className="text-xs text-[#E7DCC9] mb-1">{item.theme}</p>
                <p className="font-serif-display text-2xl font-semibold leading-snug">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-[#20201D]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={handleClose}
        >
          <div
            className="relative max-w-5xl w-full bg-[#20201D] border border-white/15 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-[#F7F2E8]">
              <div className="text-sm">
                <span className="text-[#E7DCC9]">{selectedItem.theme}</span>
                <span className="mx-2 text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums text-white/70">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Fermer l'aperçu"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#F7F2E8] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[68vh] overflow-hidden">
              <ResilientImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                className="w-full max-h-[68vh] object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Photographie précédente"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#20201D]/75 text-[#F7F2E8] hover:bg-[#183D32] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Photographie suivante"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#20201D]/75 text-[#F7F2E8] hover:bg-[#183D32] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 bg-[#20201D] text-[#F7F2E8]">
              <h3 className="font-serif-display text-2xl font-semibold mb-1">
                {selectedItem.title}
              </h3>
              <p className="text-sm text-[#E7DCC9]/90 leading-relaxed">{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
