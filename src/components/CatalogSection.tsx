import React from 'react';
import { ExternalLink, FileText, MousePointerClick, Settings2 } from 'lucide-react';
import { PASTEL_STYLES } from '../constants';
import { CatalogItem } from '../types';
import { isSafePdfUrl, sanitizeExternalUrl } from '../utils/storage';
import { DaisyAccent, StarAccent } from './BrandDecorations';

interface CatalogSectionProps {
  catalogs: CatalogItem[];
  editMode: boolean;
  onPreviewPdf: (catalog: CatalogItem) => void;
  onOpenConfig: () => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  catalogs,
  editMode,
  onPreviewPdf,
  onOpenConfig,
}) => {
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="font-hand text-2xl text-[#D63B88] mb-1">
              elige tu estilo favorito
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#23232A] tracking-tight text-balance">
              Catálogos Personalizados
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-base text-[#5C5B66] leading-relaxed">
              Haz clic en la tarjeta para abrir el catálogo interactivo en Canva o ver y descargar la versión en PDF.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenConfig}
            className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-semibold text-[#23232A] bg-[#FFFDF7] hover:bg-white border border-[#23232A]/12 px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Settings2 className="w-4 h-4 text-[#F252A2]" />
            <span>{editMode ? 'Editar enlaces de catálogo' : 'Configurar enlaces'}</span>
          </button>
        </div>

        <div
          className={
            catalogs.length === 1
              ? 'max-w-3xl mx-auto'
              : 'grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6'
          }
        >
          {catalogs.map((cat, idx) => {
            const palette = PASTEL_STYLES[cat.tone] ?? PASTEL_STYLES.bubblegum;
            const validCanva = sanitizeExternalUrl(cat.canvaUrl);
            const hasPdf = Boolean(
              (cat.pdfDataUrl && isSafePdfUrl(cat.pdfDataUrl)) ||
                (cat.pdfUrl && isSafePdfUrl(cat.pdfUrl))
            );
            const isConfigured = Boolean(validCanva || hasPdf);

            return (
              <article
                key={cat.id}
                className={`${palette.bg} border-2 ${palette.border} rounded-3xl ${
                  catalogs.length === 1 ? 'p-7 sm:p-9' : 'p-6 sm:p-7'
                } sticker-shadow pastel-card-press flex flex-col justify-between gap-6`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <p className={`text-xs font-bold tracking-wide ${palette.accent} tabular-nums`}>
                      {catalogs.length === 1
                        ? isConfigured
                          ? 'Catálogo disponible'
                          : 'Listo para vincular'
                        : `0${idx + 1} · ${isConfigured ? 'Disponible' : 'Listo para vincular'}`}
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

                {/* Acciones reales de Canva Web / PDF */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {validCanva ? (
                    <a
                      href={validCanva}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#23232A] hover:bg-[#383844] text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Abrir en Canva</span>
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenConfig}
                      className="inline-flex items-center gap-2 bg-[#23232A]/85 hover:bg-[#23232A] text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Agregar link de Canva</span>
                      <Settings2 className="w-4 h-4 shrink-0" />
                    </button>
                  )}

                  {hasPdf ? (
                    <button
                      type="button"
                      onClick={() => onPreviewPdf(cat)}
                      className="inline-flex items-center gap-2 bg-[#FFFDF7] hover:bg-white text-[#23232A] border border-[#23232A]/15 font-display font-semibold text-sm px-5 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-4 h-4 shrink-0 text-[#D63B88]" />
                      <span>Ver / Descargar PDF</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenConfig}
                      className="inline-flex items-center gap-2 bg-[#FFFDF7]/85 hover:bg-white text-[#23232A] border border-[#23232A]/15 font-semibold text-sm px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-4 h-4 shrink-0 text-[#5C5B66]" />
                      <span>Vincular PDF</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
