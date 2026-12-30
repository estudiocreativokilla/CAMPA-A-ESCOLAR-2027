import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Trash2, X } from 'lucide-react';
import { CATEGORY_OPTIONS } from '../constants';
import { PackItem } from '../types';

interface PackLightboxModalProps {
  pack: PackItem | null;
  packs: PackItem[];
  editMode: boolean;
  onClose: () => void;
  onNavigate: (pack: PackItem) => void;
  onQuote: (pack: PackItem) => void;
  onDelete: (id: string) => void;
}

export const PackLightboxModal: React.FC<PackLightboxModalProps> = ({
  pack,
  packs,
  editMode,
  onClose,
  onNavigate,
  onQuote,
  onDelete,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  React.useEffect(() => {
    setConfirmDelete(false);
  }, [pack?.id]);

  if (!pack) return null;

  const index = packs.findIndex((p) => p.id === pack.id);
  const hasPrev = index > 0;
  const hasNext = index >= 0 && index < packs.length - 1;
  const catLabel =
    CATEGORY_OPTIONS.find((c) => c.id === pack.category)?.label ?? 'Pack escolar';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#23232A]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative bg-[#FFFDF7] rounded-3xl overflow-hidden w-full max-w-4xl max-h-[92vh] grid grid-cols-1 md:grid-cols-12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#FFFDF7]/92 hover:bg-white text-[#23232A] flex items-center justify-center shadow-md cursor-pointer"
          aria-label="Cerrar vista ampliada"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Imagen */}
        <div className="md:col-span-7 relative bg-[#F7F1FC] flex items-center justify-center min-h-[260px] max-h-[60vh] md:max-h-[85vh]">
          <img
            src={pack.imageDataUrl}
            alt={pack.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />

          {hasPrev && (
            <button
              type="button"
              onClick={() => onNavigate(packs[index - 1])}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFFDF7]/92 hover:bg-white text-[#23232A] flex items-center justify-center shadow-md cursor-pointer"
              aria-label="Pack anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {hasNext && (
            <button
              type="button"
              onClick={() => onNavigate(packs[index + 1])}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFFDF7]/92 hover:bg-white text-[#23232A] flex items-center justify-center shadow-md cursor-pointer"
              aria-label="Siguiente pack"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Detalles y cotización */}
        <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-y-auto">
          <div className="space-y-3">
            <div className="text-xs font-bold text-[#D63B88] flex flex-wrap items-center gap-1.5">
              <span>{catLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#5C5B66]">{pack.gradeLabel || 'Todos los niveles'}</span>
              {pack.isSample && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#6D4C00]">Muestra inicial</span>
                </>
              )}
            </div>

            <h2 id="lightbox-title" className="font-display font-bold text-2xl text-[#23232A] leading-tight">
              {pack.title}
            </h2>

            {pack.priceRef && (
              <p className="font-display font-bold text-lg text-[#145850] tabular-nums">
                {pack.priceRef}
              </p>
            )}

            <p className="text-sm sm:text-[15px] text-[#5C5B66] leading-relaxed">
              {pack.description ||
                'Pack escolar totalmente personalizable con el nombre, grado y temática que elijas.'}
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#23232A]/10">
            <button
              type="button"
              onClick={() => {
                onClose();
                onQuote(pack);
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold py-3 px-5 rounded-full transition-colors cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Cotizar por WhatsApp</span>
            </button>

            {(editMode || !pack.isBuiltin) && (
              <div className="flex items-center justify-center">
                {confirmDelete ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#5C5B66]">
                      ¿Eliminar de la galería?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onDelete(pack.id);
                        onClose();
                      }}
                      className="text-xs font-bold text-white bg-[#D63B88] px-3 py-1.5 rounded-full cursor-pointer"
                    >
                      Sí, eliminar
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="text-xs font-semibold text-[#5C5B66] px-2.5 py-1.5 rounded-full cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5B66] hover:text-[#D63B88] py-1.5 px-3 rounded-full cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Eliminar este pack</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
