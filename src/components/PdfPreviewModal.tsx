import React from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { CatalogItem } from '../types';
import { sanitizeExternalUrl } from '../utils/storage';

interface PdfPreviewModalProps {
  catalog: CatalogItem | null;
  onClose: () => void;
}

export const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({ catalog, onClose }) => {
  if (!catalog) return null;

  const isLocalData = Boolean(catalog.pdfDataUrl?.startsWith('data:application/pdf;base64,'));
  const pdfSrc = isLocalData
    ? catalog.pdfDataUrl!
    : sanitizeExternalUrl(catalog.pdfUrl);
  const downloadName = catalog.pdfName || `${catalog.title.toLowerCase().replace(/\s+/g, '-')}.pdf`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#23232A]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FFFDF7] rounded-3xl overflow-hidden w-full max-w-4xl h-[86vh] flex flex-col shadow-2xl border border-[#23232A]/12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 border-b border-[#23232A]/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#FFE4F1] text-[#D63B88] flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 id="pdf-modal-title" className="font-display font-bold text-lg text-[#23232A] truncate">
                {catalog.title}
              </h2>
              <p className="text-xs text-[#5C5B66] truncate">{downloadName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {pdfSrc && (
              <>
                <a
                  href={pdfSrc}
                  download={downloadName}
                  className="inline-flex items-center gap-1.5 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold text-sm px-4 py-2 rounded-full transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar</span>
                </a>
                {!isLocalData && (
                  <a
                    href={pdfSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F7F1FC] text-[#23232A] border border-[#23232A]/15 font-semibold text-sm px-3.5 py-2 rounded-full transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="hidden sm:inline">Abrir</span>
                  </a>
                )}
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full hover:bg-[#23232A]/8 flex items-center justify-center cursor-pointer"
              aria-label="Cerrar vista previa"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#EAE5F0] relative">
          {pdfSrc ? (
            <iframe
              src={pdfSrc}
              title={`Vista previa PDF ${catalog.title}`}
              className="w-full h-full border-0"
            />
          ) : (
            <div className="h-full flex items-center justify-center p-8 text-center">
              <p className="text-[#5C5B66] font-semibold">
                Este catálogo aún no tiene un archivo PDF válido configurado.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
