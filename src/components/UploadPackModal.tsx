import React, { useState } from 'react';
import { ImagePlus, Trash2, UploadCloud, X } from 'lucide-react';
import { CATEGORY_OPTIONS } from '../constants';
import { PackCategory, PackItem } from '../types';
import { compressImageFile } from '../utils/storage';

interface UploadPackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSavePacks: (newPacks: PackItem[]) => void;
}

interface PendingImage {
  tempId: string;
  fileName: string;
  title: string;
  dataUrl: string;
}

export const UploadPackModal: React.FC<UploadPackModalProps> = ({
  isOpen,
  onClose,
  onSavePacks,
}) => {
  const [pendingImages, setPendingImages] = useState<PendingImage[]>([]);
  const [category, setCategory] = useState<PackCategory>('packs-etiquetas');
  const [gradeLabel, setGradeLabel] = useState('Inicial / Primaria');
  const [priceRef, setPriceRef] = useState('');
  const [description, setDescription] = useState('');
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const resetForm = () => {
    setPendingImages([]);
    setCategory('packs-etiquetas');
    setGradeLabel('Inicial / Primaria');
    setPriceRef('');
    setDescription('');
    setErrorMsg('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const processFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setProcessing(true);
    setErrorMsg('');
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    const loaded: PendingImage[] = [];

    for (const file of Array.from(fileList)) {
      if (!allowed.includes(file.type)) {
        setErrorMsg('Solo se admiten imágenes JPG, PNG o WEBP.');
        continue;
      }
      try {
        const compressed = await compressImageFile(file, 1100, 0.8);
        const cleanTitle = file.name
          .replace(/\.[^.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .trim();
        loaded.push({
          tempId: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          fileName: file.name,
          title: cleanTitle ? cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1) : 'Pack escolar',
          dataUrl: compressed,
        });
      } catch {
        setErrorMsg('No se pudo procesar una de las imágenes seleccionadas.');
      }
    }

    setPendingImages((prev) => [...prev, ...loaded]);
    setProcessing(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    void processFiles(e.dataTransfer.files);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pendingImages.length === 0) {
      setErrorMsg('Selecciona al menos una imagen del pack.');
      return;
    }

    const now = new Date().toISOString();
    const newPacks: PackItem[] = pendingImages.map((img, i) => ({
      id: `pack-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      title: img.title.trim() || `Pack escolar ${i + 1}`,
      category,
      gradeLabel: gradeLabel.trim() || 'Todos los niveles',
      description: description.trim(),
      priceRef: priceRef.trim() || undefined,
      imageDataUrl: img.dataUrl,
      createdAt: now,
      isSample: false,
    }));

    onSavePacks(newPacks);
    handleClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#23232A]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-pack-title"
    >
      <div className="bg-[#FFFDF7] rounded-3xl border border-[#23232A]/12 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-[#FFFDF7]/95 backdrop-blur-xs border-b border-[#23232A]/8 px-6 py-4 flex items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#FFE4F1] text-[#D63B88] flex items-center justify-center">
              <ImagePlus className="w-5 h-5" />
            </span>
            <div>
              <h2 id="upload-pack-title" className="font-display font-bold text-xl text-[#23232A]">
                Subir pack realizado
              </h2>
              <p className="text-xs text-[#5C5B66]">
                JPG, PNG o WEBP · Se guardan en tu navegador y puedes respaldarlos en JSON
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-full hover:bg-[#23232A]/8 flex items-center justify-center cursor-pointer"
            aria-label="Cerrar ventana"
          >
            <X className="w-5 h-5 text-[#23232A]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Zona drag & drop */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="rounded-2xl border-2 border-dashed border-[#F252A2]/50 bg-[#FFE4F1]/25 hover:bg-[#FFE4F1]/45 transition-colors p-7 text-center cursor-pointer"
          >
            <UploadCloud className="w-9 h-9 text-[#D63B88] mx-auto mb-2" />
            <p className="font-display font-semibold text-[#23232A]">
              {processing
                ? 'Optimizando imágenes...'
                : 'Haz clic o arrastra una o varias fotos aquí'}
            </p>
            <p className="text-xs text-[#5C5B66] mt-1">
              Las fotos se ajustan automáticamente para ahorrar espacio en el navegador.
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={(e) => {
                void processFiles(e.target.files);
                e.target.value = '';
              }}
              className="sr-only"
            />
          </div>

          {errorMsg && (
            <p className="text-sm font-semibold text-[#B3216A] bg-[#FFE4F1] px-4 py-2.5 rounded-xl">
              {errorMsg}
            </p>
          )}

          {/* Vista previa editable de cada foto seleccionada */}
          {pendingImages.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-bold text-[#5C5B66] tabular-nums">
                {pendingImages.length}{' '}
                {pendingImages.length === 1 ? 'imagen lista' : 'imágenes listas'}
              </p>
              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {pendingImages.map((img) => (
                  <div
                    key={img.tempId}
                    className="flex items-center gap-3 p-2.5 bg-white rounded-2xl border border-[#23232A]/10"
                  >
                    <img
                      src={img.dataUrl}
                      alt={img.title}
                      className="w-16 h-12 rounded-xl object-cover shrink-0 bg-[#F7F1FC]"
                    />
                    <div className="flex-1 min-w-0">
                      <label className="sr-only" htmlFor={`title-${img.tempId}`}>
                        Título del pack
                      </label>
                      <input
                        id={`title-${img.tempId}`}
                        type="text"
                        value={img.title}
                        onChange={(e) => {
                          const value = e.target.value;
                          setPendingImages((prev) =>
                            prev.map((item) =>
                              item.tempId === img.tempId ? { ...item, title: value } : item
                            )
                          );
                        }}
                        placeholder="Título del pack (ej. Pack Capibara 3° grado)"
                        className="w-full text-sm font-semibold text-[#23232A] bg-[#FFFDF7] border border-[#23232A]/15 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setPendingImages((prev) =>
                          prev.filter((item) => item.tempId !== img.tempId)
                        )
                      }
                      className="p-2 rounded-full text-[#5C5B66] hover:text-[#D63B88] hover:bg-[#FFE4F1] cursor-pointer shrink-0"
                      aria-label="Quitar imagen"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Campos compartidos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="pack-category"
                className="block text-sm font-bold text-[#23232A] mb-1.5"
              >
                Categoría
              </label>
              <select
                id="pack-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PackCategory)}
                className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pack-grade"
                className="block text-sm font-bold text-[#23232A] mb-1.5"
              >
                Grado o nivel
              </label>
              <input
                id="pack-grade"
                type="text"
                value={gradeLabel}
                onChange={(e) => setGradeLabel(e.target.value)}
                placeholder="Ej. Inicial, 2° grado, Primaria"
                className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
              />
            </div>

            <div>
              <label
                htmlFor="pack-price"
                className="block text-sm font-bold text-[#23232A] mb-1.5"
              >
                Precio referencial (opcional)
              </label>
              <input
                id="pack-price"
                type="text"
                value={priceRef}
                onChange={(e) => setPriceRef(e.target.value)}
                placeholder="Ej. Desde S/ 35"
                className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="pack-desc"
                className="block text-sm font-bold text-[#23232A] mb-1.5"
              >
                Nota o detalles (opcional)
              </label>
              <textarea
                id="pack-desc"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ej. Vinilo laminado lavable, incluye 45 etiquetas para cuadernos y lápices."
                className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3.5 py-2.5 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2] resize-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#23232A]/8">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#5C5B66] hover:bg-[#23232A]/6 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={processing || pendingImages.length === 0}
              className="px-6 py-2.5 rounded-full bg-[#F252A2] hover:bg-[#D63B88] disabled:opacity-50 text-white font-display font-semibold text-sm transition-colors cursor-pointer"
            >
              {pendingImages.length > 1
                ? `Guardar ${pendingImages.length} packs`
                : 'Guardar pack en galería'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
