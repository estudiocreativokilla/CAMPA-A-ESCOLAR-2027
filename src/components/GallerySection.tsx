import React, { useState } from 'react';
import {
  Download,
  Expand,
  ImagePlus,
  MessageCircle,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { CATEGORY_OPTIONS, FILTER_TABS, PASTEL_STYLES } from '../constants';
import { FilterCategory, PackItem } from '../types';
import { DaisyAccent } from './BrandDecorations';

interface GallerySectionProps {
  packs: PackItem[];
  editMode: boolean;
  onOpenUpload: () => void;
  onSelectPack: (pack: PackItem) => void;
  onQuotePack: (pack: PackItem) => void;
  onDeletePack: (id: string) => void;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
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
  editMode,
  onOpenUpload,
  onSelectPack,
  onQuotePack,
  onDeletePack,
  onExportBackup,
  onImportBackupFile,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('todos');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const importInputRef = React.useRef<HTMLInputElement>(null);

  const filteredPacks =
    activeFilter === 'todos' ? packs : packs.filter((p) => p.category === activeFilter);

  const getCategoryMeta = (id: PackItem['category']) =>
    CATEGORY_OPTIONS.find((c) => c.id === id) ?? CATEGORY_OPTIONS[0];

  const handleImportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportBackupFile(file);
    }
    e.target.value = '';
  };

  return (
    <section id="galeria" className="relative py-16 md:py-22 bg-[#FFFDF7]">
      <DaisyAccent
        className="pointer-events-none hidden lg:block absolute top-10 right-8 w-10 h-10 opacity-75"
        petalColor="#D3B6F2"
        centerColor="#FAD153"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de galería */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="font-hand text-2xl text-[#D63B88] mb-1">
              trabajos hechos en nuestro taller
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#23232A] tracking-tight text-balance">
              Galería de Packs Escolares
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-base text-[#5C5B66] leading-relaxed">
              Explora nuestros packs realizados o sube fotos nuevas directo desde tu navegador.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex items-center gap-2 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
            >
              <ImagePlus className="w-4 h-4 shrink-0" />
              <span>+ Subir pack realizado</span>
            </button>

            <button
              type="button"
              onClick={onExportBackup}
              className="inline-flex items-center gap-1.5 bg-[#FFFDF7] hover:bg-[#F7F1FC] text-[#23232A] border border-[#23232A]/15 font-semibold text-sm px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Descargar copia de respaldo en JSON"
            >
              <Download className="w-4 h-4 text-[#5C5B66]" />
              <span>Exportar JSON</span>
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 bg-[#FFFDF7] hover:bg-[#E1F7F4] text-[#23232A] border border-[#23232A]/15 font-semibold text-sm px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Importar copia de respaldo en JSON"
            >
              <Upload className="w-4 h-4 text-[#145850]" />
              <span>Importar JSON</span>
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportChange}
              className="sr-only"
              aria-label="Importar archivo de respaldo JSON"
            />
          </div>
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
              {packs.length === 0
                ? 'Tu galería está lista para tus primeros packs'
                : 'Aún no hay packs en esta categoría'}
            </p>
            <p className="mt-2 text-sm text-[#5C5B66] max-w-md mx-auto">
              {packs.length === 0
                ? 'Sube las fotos de tus trabajos realizados desde tu dispositivo para mostrarlos aquí.'
                : 'Sube una foto nueva en esta categoría o cambia el filtro para ver todos los trabajos.'}
            </p>
            <button
              type="button"
              onClick={onOpenUpload}
              className="mt-5 inline-flex items-center gap-2 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
              <span>Subir pack ahora</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
            {filteredPacks.map((pack) => {
              const catMeta = getCategoryMeta(pack.category);
              const tone = PASTEL_STYLES[catMeta.tone];
              const isConfirming = confirmDeleteId === pack.id;

              return (
                <article
                  key={pack.id}
                  className="group bg-white rounded-3xl border border-[#23232A]/10 overflow-hidden sticker-shadow pastel-card-press flex flex-col"
                >
                  {/* Imagen vertical 3:4 para no recortar las fotos reales */}
                  <div className="relative aspect-[3/4] bg-[#F7F1FC] overflow-hidden">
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

                    {/* Botón discreto de ampliar */}
                    <button
                      type="button"
                      onClick={() => onSelectPack(pack)}
                      className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#FFFDF7]/92 hover:bg-white text-[#23232A] flex items-center justify-center shadow-sm opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                      aria-label={`Ampliar ${pack.title}`}
                    >
                      <Expand className="w-4 h-4" />
                    </button>

                    {pack.isSample && (
                      <span className="absolute top-3 left-3 bg-[#FFFDF7]/92 text-[#23232A] text-xs font-bold px-2.5 py-1 rounded-full shadow-xs border border-[#23232A]/10">
                        Muestra inicial
                      </span>
                    )}
                  </div>

                  {/* Información limpia sin saturación de insignias */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-semibold text-[#5C5B66]">
                        <span className={tone.accent}>{catMeta.label}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pack.gradeLabel || 'Todos los niveles'}</span>
                        {pack.priceRef && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#23232A] font-bold tabular-nums">
                              {pack.priceRef}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display font-bold text-lg text-[#23232A] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectPack(pack)}
                          className="text-left hover:text-[#D63B88] transition-colors cursor-pointer"
                        >
                          {pack.title}
                        </button>
                      </h3>

                      {pack.description && (
                        <p className="text-sm text-[#5C5B66] line-clamp-2 leading-relaxed">
                          {pack.description}
                        </p>
                      )}
                    </div>

                    {/* Acciones inferiores */}
                    <div className="pt-3 border-t border-[#23232A]/8 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onQuotePack(pack)}
                        className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#D63B88] hover:text-[#23232A] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Cotizar este pack</span>
                      </button>

                      {(editMode || !pack.isBuiltin) && (
                        <div className="flex items-center gap-1.5">
                          {isConfirming ? (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  onDeletePack(pack.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="text-xs font-bold text-white bg-[#D63B88] hover:bg-[#b82c72] px-2.5 py-1 rounded-full cursor-pointer"
                              >
                                Eliminar
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="text-xs font-semibold text-[#5C5B66] hover:text-[#23232A] px-2 py-1 rounded-full cursor-pointer"
                              >
                                No
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(pack.id)}
                              className="p-2 rounded-full text-[#5C5B66] hover:text-[#D63B88] hover:bg-[#FFE4F1] transition-colors cursor-pointer"
                              aria-label={`Eliminar ${pack.title}`}
                              title="Eliminar pack"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
