import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, X, ZoomIn } from 'lucide-react';
import { CatalogPreviewPage } from '../types';

interface CatalogCarouselProps {
  pages: CatalogPreviewPage[];
}

export const CatalogCarousel: React.FC<CatalogCarouselProps> = ({ pages }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasMountedRef = useRef(false);

  const total = pages.length;

  const goPrev = () => {
    setActiveIndex((curr) => (curr - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((curr) => (curr + 1) % total);
  };

  const goTo = (index: number) => {
    if (index >= 0 && index < total) {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const thumb = thumbRefs.current[activeIndex];
    if (thumb) {
      thumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeIndex]);

  useEffect(() => {
    if (!isZoomOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsZoomOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((curr) => (curr - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((curr) => (curr + 1) % total);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isZoomOpen, total]);

  if (total === 0) return null;

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const activePage = pages[activeIndex];
  const prevPage = pages[prevIndex];
  const nextPage = pages[nextIndex];

  const markFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  const handleRegionKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const renderPageImage = (
    page: CatalogPreviewPage,
    className: string,
    eager = false
  ) => {
    if (failedImages[page.id]) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#FFFDF7] text-[#5C5B66] p-6 text-center">
          <ImageOff className="w-8 h-8 text-[#F59AC6]" />
          <p className="text-sm font-semibold">{page.title}</p>
          <p className="text-xs">No se pudo cargar esta página.</p>
        </div>
      );
    }

    return (
      <img
        src={page.imageUrl}
        alt={`${page.title} — Página ${pages.findIndex((p) => p.id === page.id) + 1} de ${total}`}
        loading={eager ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => markFailed(page.id)}
        className={className}
      />
    );
  };

  return (
    <div
      className="mt-14 sm:mt-16"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Vista previa del catálogo escolar 2027"
      tabIndex={0}
      onKeyDown={handleRegionKeyDown}
    >
      <div className="text-center max-w-xl mx-auto mb-7 sm:mb-9">
        <p className="font-hand text-2xl text-[#D63B88] mb-0.5">
          hojea aquí sin salir
        </p>
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#23232A] tracking-tight">
          Vista previa del catálogo
        </h3>
        <p className="mt-1.5 text-sm sm:text-[15px] text-[#5C5B66]">
          Desliza o usa las flechas para revisar packs, precios y fechas de entrega.
        </p>
      </div>

      {/* Escenario flotante con vistas laterales y flechas izquierda / derecha */}
      <div className="relative flex items-center justify-center min-h-[420px] sm:min-h-[540px] lg:min-h-[590px] px-2 sm:px-6">
        {/* Página anterior flotante (desktop) */}
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Ver página anterior: ${prevPage.title}`}
            className="hidden md:block absolute left-4 lg:left-10 xl:left-16 z-10 w-[230px] lg:w-[270px] aspect-[4/5] rounded-3xl bg-white p-2 border-2 border-white sticker-shadow opacity-60 hover:opacity-90 -rotate-6 hover:-rotate-3 -translate-y-2 hover:-translate-y-4 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F252A2]"
          >
            <div className="w-full h-full rounded-[18px] overflow-hidden bg-[#FFFDF7]">
              {renderPageImage(prevPage, 'w-full h-full object-contain')}
            </div>
          </button>
        )}

        {/* Página siguiente flotante (desktop) */}
        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label={`Ver página siguiente: ${nextPage.title}`}
            className="hidden md:block absolute right-4 lg:right-10 xl:right-16 z-10 w-[230px] lg:w-[270px] aspect-[4/5] rounded-3xl bg-white p-2 border-2 border-white sticker-shadow opacity-60 hover:opacity-90 rotate-6 hover:rotate-3 -translate-y-2 hover:-translate-y-4 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F252A2]"
          >
            <div className="w-full h-full rounded-[18px] overflow-hidden bg-[#FFFDF7]">
              {renderPageImage(nextPage, 'w-full h-full object-contain')}
            </div>
          </button>
        )}

        {/* Flecha izquierda */}
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Página anterior del catálogo"
            className="absolute left-0 sm:left-2 lg:left-4 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#FFFDF7] hover:bg-[#F59AC6] text-[#23232A] border-2 border-[#23232A]/12 sticker-shadow flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F252A2]"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
          </button>
        )}

        {/* Página activa flotante */}
        <div
          className="relative z-20 w-full max-w-[330px] sm:max-w-[420px] lg:max-w-[460px] mx-10 sm:mx-14"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative rounded-[28px] bg-white p-2.5 sm:p-3 border-2 border-white shadow-[0_22px_48px_-16px_rgba(35,35,42,0.28)] transition-transform duration-300 hover:-translate-y-1">
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              aria-label={`Ampliar página ${activeIndex + 1}: ${activePage.title}`}
              className="group relative block w-full aspect-[4/5] rounded-[20px] overflow-hidden bg-[#FFFDF7] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F252A2]"
            >
              {renderPageImage(
                activePage,
                'w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.015]',
                true
              )}
              <span
                className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#23232A]/80 text-white text-xs font-semibold px-3 py-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Ampliar</span>
              </span>
            </button>
          </div>
        </div>

        {/* Flecha derecha */}
        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Página siguiente del catálogo"
            className="absolute right-0 sm:right-2 lg:right-4 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#FFFDF7] hover:bg-[#F59AC6] text-[#23232A] border-2 border-[#23232A]/12 sticker-shadow flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F252A2]"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
          </button>
        )}
      </div>

      {/* Información de la página activa */}
      <div className="mt-5 flex flex-col items-center text-center gap-1">
        <p className="font-display font-bold text-base sm:text-lg text-[#23232A]">
          {activePage.title}
        </p>
        <p className="text-xs sm:text-sm font-semibold text-[#5C5B66] tabular-nums">
          Página {activeIndex + 1} de {total}
        </p>
      </div>

      {/* Miniaturas para saltar directamente a cualquier página */}
      {total > 1 && (
        <div
          className="mt-5 max-w-3xl mx-auto flex items-center gap-2.5 overflow-x-auto px-2 pb-3 pt-1"
          aria-label="Miniaturas del catálogo"
        >
          {pages.map((page, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={page.id}
                ref={(el) => {
                  thumbRefs.current[index] = el;
                }}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Ir a página ${index + 1}: ${page.title}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative shrink-0 w-14 sm:w-16 aspect-[4/5] rounded-xl overflow-hidden bg-white border-2 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F252A2] ${
                  isActive
                    ? 'border-[#F252A2] shadow-[0_6px_16px_-6px_rgba(242,82,162,0.55)] scale-105 opacity-100'
                    : 'border-white opacity-65 hover:opacity-100 hover:border-[#F59AC6]'
                }`}
              >
                {renderPageImage(page, 'w-full h-full object-contain')}
                <span className="sr-only">Página {index + 1}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Vista ampliada (lightbox) */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#23232A]/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Catálogo ampliado: ${activePage.title}`}
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[92vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-3 text-white px-1">
              <div className="min-w-0">
                <p className="font-display font-bold text-base sm:text-lg truncate">
                  {activePage.title}
                </p>
                <p className="text-xs text-white/75 tabular-nums">
                  Página {activeIndex + 1} de {total}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              {total > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Página anterior"
                  className="absolute left-1 sm:-left-5 z-20 w-11 h-11 rounded-full bg-[#FFFDF7] hover:bg-[#F59AC6] text-[#23232A] sticker-shadow flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
                </button>
              )}

              <div className="max-h-[78vh] w-full rounded-2xl bg-[#FFFDF7] p-2 shadow-2xl flex items-center justify-center overflow-hidden">
                {renderPageImage(
                  activePage,
                  'max-h-[75vh] w-auto max-w-full object-contain rounded-xl',
                  true
                )}
              </div>

              {total > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Página siguiente"
                  className="absolute right-1 sm:-right-5 z-20 w-11 h-11 rounded-full bg-[#FFFDF7] hover:bg-[#F59AC6] text-[#23232A] sticker-shadow flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
