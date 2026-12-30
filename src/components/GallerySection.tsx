import React, { useState } from 'react';
import { Expand, MessageCircle, Sparkles } from 'lucide-react';
import { FILTER_TABS } from '../constants';
import { FilterCategory, PackItem } from '../types';
import { DaisyAccent } from './BrandDecorations';

interface GallerySectionProps {
  packs: PackItem[];
  onSelectPack: (pack: PackItem) => void;
  onQuotePack: (pack: PackItem) => void;
}

const PackImageWithFallback: React.FC<{ src: string; alt: string; title: string }> = ({
  src,
  alt,
  title,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#F7F1FC] text-[#5C5B66] p-6 text-center">
        <Sparkles className="w-8 h-8 text-[#F252A2] mb-2" />
        <span className="font-display font-semibold text-sm text-[#23232A]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
};

export const GallerySection: React.FC<GallerySectionProps> = ({
  packs,
  onSelectPack,
  onQuotePack,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('todos');

  const filteredPacks =
    activeFilter === 'todos' ? packs : packs.filter((p) => p.category === activeFilter);

  return (
    <section id="galeria" className="relative py-16 md:py-22 bg-[#FFFDF7]">
      <DaisyAccent
        className="pointer-events-none hidden lg:block absolute top-10 right-8 w-10 h-10 opacity-75"
        petalColor="#D3B6F2"
        centerColor="#FAD153"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de galería */}
        <div className="max-w-2xl mb-8">
          <p className="font-hand text-2xl text-[#D63B88] mb-1">
            trabajos hechos en nuestro taller
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#23232A] tracking-tight text-balance">
            Galería de Packs Escolares
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-base text-[#5C5B66] leading-relaxed">
            Mira algunos de nuestros packs de etiquetas escolares, bolsitas y llaveros personalizados. Haz clic en cualquier foto para verla en grande o cotizarla.
          </p>
        </div>

        {/* Barra de filtros interactivos */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8"
          role="tablist"
          aria-label="Filtrar galería por categoría"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            const count =
              tab.id === 'todos'
                ? packs.length
                : packs.filter((p) => p.category === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums border ${
                  isActive
                    ? 'bg-[#23232A] text-white border-[#23232A]'
                    : 'bg-white text-[#5C5B66] border-[#23232A]/12 hover:border-[#F252A2] hover:text-[#23232A]'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Cuadrícula de packs */}
        {filteredPacks.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-[#D3B6F2] bg-[#F7F1FC]/60 p-10 text-center">
            <p className="font-display font-bold text-xl text-[#23232A]">
              No hay packs en esta categoría por ahora
            </p>
            <p className="mt-2 text-sm text-[#5C5B66] max-w-md mx-auto">
              Selecciona otra categoría para ver el resto de trabajos realizados.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {filteredPacks.map((pack) => (
              <article
                key={pack.id}
                className="group relative aspect-[3/4] bg-[#F7F1FC] rounded-3xl border border-[#23232A]/10 overflow-hidden sticker-shadow pastel-card-press"
              >
                <button
                  type="button"
                  onClick={() => onSelectPack(pack)}
                  className="w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F252A2]"
                  aria-label={`Ver ${pack.title} ampliado`}
                >
                  <PackImageWithFallback
                    src={pack.imageDataUrl}
                    alt={pack.title}
                    title={pack.title}
                  />
                </button>

                {/* Botones discretos al pasar el cursor */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => onQuotePack(pack)}
                    className="w-9 h-9 rounded-full bg-[#F252A2]/95 hover:bg-[#D63B88] text-white flex items-center justify-center shadow-sm cursor-pointer transition-colors"
                    aria-label={`Cotizar ${pack.title} por WhatsApp`}
                    title="Cotizar por WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPack(pack)}
                    className="w-9 h-9 rounded-full bg-[#FFFDF7]/92 hover:bg-white text-[#23232A] flex items-center justify-center shadow-sm cursor-pointer transition-colors"
                    aria-label={`Ampliar ${pack.title}`}
                    title="Ampliar foto"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
