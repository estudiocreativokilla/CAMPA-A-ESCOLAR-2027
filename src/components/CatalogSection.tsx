import React from 'react';
import { ExternalLink, MousePointerClick } from 'lucide-react';
import { CATALOG_PREVIEW_PAGES, DEFAULT_CANVA_URL, PASTEL_STYLES } from '../constants';
import { CatalogItem } from '../types';
import { sanitizeExternalUrl } from '../utils/storage';
import { DaisyAccent, StarAccent } from './BrandDecorations';
import { CatalogCarousel } from './CatalogCarousel';

interface CatalogSectionProps {
  catalogs: CatalogItem[];
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ catalogs }) => {
  return (
    <section
      id="catalogos"
      className="relative py-16 md:py-20 bg-[#F7F1FC] overflow-x-clip"
    >
      {/* Decoraciones suaves únicamente en esquinas */}
      <DaisyAccent
        className="pointer-events-none hidden sm:block absolute top-6 left-6 w-10 h-10 opacity-75"
        petalColor="#FFFFFF"
        centerColor="#FAD153"
      />
      <StarAccent
        className="pointer-events-none hidden sm:block absolute bottom-8 right-8 w-7 h-7 opacity-80"
        color="#F59AC6"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-2xl mb-10">
          <p className="font-hand text-2xl text-[#D63B88] mb-1">
            elige tu pack favorito
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#23232A] tracking-tight text-balance">
            Catálogo Escolar 2027
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-base text-[#5C5B66] leading-relaxed">
            Haz clic en la tarjeta para abrir el catálogo interactivo en Canva y elegir tu pack escolar.
          </p>
        </div>

        <div
          className={
            catalogs.length === 1
              ? 'max-w-3xl mx-auto'
              : 'grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6'
          }
        >
          {catalogs.map((cat) => {
            const palette = PASTEL_STYLES[cat.tone] ?? PASTEL_STYLES.bubblegum;
            const validCanva = sanitizeExternalUrl(cat.canvaUrl) || DEFAULT_CANVA_URL;

            return (
              <article
                key={cat.id}
                className={`${palette.bg} border-2 ${palette.border} rounded-3xl ${
                  catalogs.length === 1 ? 'p-7 sm:p-9' : 'p-6 sm:p-7'
                } sticker-shadow pastel-card-press flex flex-col justify-between gap-6`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <p className={`text-xs font-bold tracking-wide ${palette.accent}`}>
                      Catálogo disponible
                    </p>
                    <h3
                      className={`font-display font-bold text-[#23232A] leading-tight ${
                        catalogs.length === 1 ? 'text-2xl sm:text-3xl' : 'text-2xl'
                      }`}
                    >
                      {cat.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#23232A]/85 leading-relaxed max-w-xl">
                      {cat.subtitle}
                    </p>
                  </div>

                  {/* Ícono de puntero/clic estilo catálogo interactivo */}
                  <span
                    className={`${
                      catalogs.length === 1 ? 'w-14 h-14' : 'w-12 h-12'
                    } rounded-2xl bg-[#FFFDF7]/90 border border-[#23232A]/10 flex items-center justify-center shrink-0 text-[#23232A] shadow-xs`}
                    aria-hidden="true"
                  >
                    <MousePointerClick
                      className={catalogs.length === 1 ? 'w-7 h-7' : 'w-6 h-6'}
                      strokeWidth={2.2}
                    />
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={validCanva}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#23232A] hover:bg-[#383844] text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Abrir en Canva</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Carrusel flotante con todas las páginas del catálogo */}
        <CatalogCarousel pages={CATALOG_PREVIEW_PAGES} />
      </div>
    </section>
  );
};
