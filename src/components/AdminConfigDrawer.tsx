import React, { useState } from 'react';
import {
  Download,
  FileText,
  ImagePlus,
  Lock,
  Save,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import { PASTEL_STYLES } from '../constants';
import { CatalogItem, PastelTone, StudioSettings } from '../types';
import {
  compressImageFile,
  estimateStorageUsageKb,
  formatWhatsAppDisplay,
  readFileAsDataUrl,
} from '../utils/storage';

interface AdminConfigDrawerProps {
  isOpen: boolean;
  settings: StudioSettings;
  editMode: boolean;
  onToggleEditMode: (next: boolean) => void;
  onClose: () => void;
  onSaveSettings: (next: StudioSettings) => boolean;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
  onNotify: (kind: 'success' | 'info' | 'error', text: string) => void;
}

const TONE_CHOICES: { id: PastelTone; label: string; swatch: string }[] = [
  { id: 'bubblegum', label: 'Rosa chicle', swatch: 'bg-[#F59AC6]' },
  { id: 'mint', label: 'Menta pastel', swatch: 'bg-[#6DC2B8]' },
  { id: 'lilac', label: 'Lila suave', swatch: 'bg-[#D3B6F2]' },
  { id: 'purple', label: 'Morado pastel', swatch: 'bg-[#CE8CE0]' },
  { id: 'sun', label: 'Amarillo cálido', swatch: 'bg-[#FAD153]' },
];

export const AdminConfigDrawer: React.FC<AdminConfigDrawerProps> = ({
  isOpen,
  settings,
  editMode,
  onToggleEditMode,
  onClose,
  onSaveSettings,
  onExportBackup,
  onImportBackupFile,
  onNotify,
}) => {
  const [draft, setDraft] = useState<StudioSettings>(settings);
  const [activeTab, setActiveTab] = useState<'general' | 'catalogs' | 'backup'>('catalogs');
  const [pinInput, setPinInput] = useState('');
  const [unlocked, setUnlocked] = useState(!settings.editPinEnabled);
  const [pinError, setPinError] = useState('');

  const logoInputRef = React.useRef<HTMLInputElement>(null);
  const importInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (isOpen) {
      setDraft(settings);
      setUnlocked(!settings.editPinEnabled || editMode);
      setPinInput('');
      setPinError('');
    }
  }, [isOpen, settings, editMode]);

  if (!isOpen) return null;

  const storageKb = estimateStorageUsageKb();

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === settings.editPin) {
      setUnlocked(true);
      onToggleEditMode(true);
      setPinError('');
    } else {
      setPinError('Código incorrecto. Revisa tu PIN de edición.');
    }
  };

  const handleLogoUpload = async (file: File | undefined) => {
    if (!file) return;
    if (!['image/png', 'image/svg+xml', 'image/webp', 'image/jpeg'].includes(file.type)) {
      onNotify('error', 'El logo debe ser un archivo PNG, SVG, WEBP o JPG.');
      return;
    }
    try {
      const dataUrl = await compressImageFile(file, 480, 0.9);
      setDraft((prev) => ({ ...prev, logoDataUrl: dataUrl }));
      onNotify('info', 'Logo cargado en la vista previa. Pulsa "Guardar cambios" para aplicarlo.');
    } catch {
      onNotify('error', 'No se pudo procesar el logo seleccionado.');
    }
  };

  const handlePdfUpload = async (catalogId: string, file: File | undefined) => {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      onNotify('error', 'Selecciona únicamente un archivo en formato PDF.');
      return;
    }
    // Límite amigable para localStorage (aprox. 2.2 MB)
    if (file.size > 2_200_000) {
      onNotify(
        'error',
        'Este PDF pesa más de 2 MB. Para catálogos pesados, súbelo a Google Drive o Canva y pega el enlace directo.'
      );
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setDraft((prev) => ({
        ...prev,
        catalogs: prev.catalogs.map((cat) =>
          cat.id === catalogId
            ? { ...cat, pdfDataUrl: dataUrl, pdfName: file.name }
            : cat
        ),
      }));
      onNotify('info', `PDF "${file.name}" adjuntado. Pulsa "Guardar cambios" para conservarlo.`);
    } catch {
      onNotify('error', 'No se pudo leer el archivo PDF.');
    }
  };

  const updateCatalog = (id: string, patch: Partial<CatalogItem>) => {
    setDraft((prev) => ({
      ...prev,
      catalogs: prev.catalogs.map((cat) => (cat.id === id ? { ...cat, ...patch } : cat)),
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onSaveSettings(draft);
    if (ok) {
      onToggleEditMode(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#23232A]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FFFDF7] h-full flex flex-col shadow-2xl border-l border-[#23232A]/12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del panel */}
        <div className="px-6 py-4 border-b border-[#23232A]/10 flex items-center justify-between gap-4 bg-[#F7F1FC]">
          <div>
            <h2 id="config-drawer-title" className="font-display font-bold text-xl text-[#23232A]">
              Configuración del estudio
            </h2>
            <p className="text-xs text-[#5C5B66]">
              Edita tus catálogos de Canva, PDF, logo y número de WhatsApp
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white hover:bg-[#FFE4F1] flex items-center justify-center cursor-pointer"
            aria-label="Cerrar panel de configuración"
          >
            <X className="w-5 h-5 text-[#23232A]" />
          </button>
        </div>

        {/* Bloqueo opcional por PIN */}
        {!unlocked ? (
          <form onSubmit={handleUnlockSubmit} className="p-8 flex-1 flex flex-col justify-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFE4F1] text-[#D63B88] flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl text-[#23232A]">
              Desbloquear modo edición
            </h3>
            <p className="text-sm text-[#5C5B66]">
              Ingresa el código que configuraste para modificar enlaces, logo o galería.
            </p>
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="PIN de edición"
              className="w-full max-w-xs rounded-xl border border-[#23232A]/20 bg-white px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
            />
            {pinError && <p className="text-sm font-semibold text-[#D63B88]">{pinError}</p>}
            <button
              type="submit"
              className="self-start inline-flex items-center gap-2 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold px-6 py-2.5 rounded-full cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              <span>Entrar</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleSave} className="flex-1 flex flex-col min-h-0">
            {/* Pestañas y switch de modo edición */}
            <div className="px-6 pt-4 pb-3 border-b border-[#23232A]/8 space-y-3">
              <div className="flex items-center justify-between gap-3 bg-white border border-[#23232A]/10 rounded-2xl px-4 py-2.5">
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-[#23232A]">Modo edición en la galería</p>
                  <p className="text-xs text-[#5C5B66]">
                    Muestra botones para eliminar también las tarjetas de muestra
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={editMode}
                  onClick={() => onToggleEditMode(!editMode)}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors cursor-pointer shrink-0 ${
                    editMode ? 'bg-[#F252A2]' : 'bg-[#D6D2DC]'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      editMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {(
                  [
                    { id: 'catalogs', label: 'Catálogos' },
                    { id: 'general', label: 'Logo y WhatsApp' },
                    { id: 'backup', label: 'Respaldo' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-[#23232A] text-white'
                        : 'bg-[#F7F1FC] text-[#5C5B66] hover:text-[#23232A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contenido desplazable */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {activeTab === 'catalogs' && (
                <div className="space-y-5">
                  <p className="text-xs text-[#5C5B66] leading-relaxed">
                    Pega el enlace público de tu catálogo de <strong>Canva</strong> (se abrirá en una pestaña nueva) o adjunta un <strong>PDF</strong> ligero (o pega el enlace de un PDF en Drive/web).
                  </p>

                  {draft.catalogs.map((cat, idx) => {
                    const tone = PASTEL_STYLES[cat.tone] ?? PASTEL_STYLES.bubblegum;
                    return (
                      <div
                        key={cat.id}
                        className="rounded-2xl bg-white border border-[#23232A]/12 p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-xs font-bold ${tone.accent} tabular-nums`}>
                            Tarjeta 0{idx + 1}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {TONE_CHOICES.map((c) => (
                              <button
                                key={c.id}
                                type="button"
                                onClick={() => updateCatalog(cat.id, { tone: c.id })}
                                className={`w-5 h-5 rounded-full ${c.swatch} cursor-pointer border-2 ${
                                  cat.tone === c.id ? 'border-[#23232A] scale-110' : 'border-transparent'
                                }`}
                                title={c.label}
                                aria-label={`Color ${c.label}`}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5">
                          <input
                            type="text"
                            value={cat.title}
                            onChange={(e) => updateCatalog(cat.id, { title: e.target.value })}
                            placeholder="Título del catálogo"
                            className="w-full rounded-xl border border-[#23232A]/15 bg-[#FFFDF7] px-3 py-2 text-sm font-bold text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                          />
                          <input
                            type="text"
                            value={cat.subtitle}
                            onChange={(e) => updateCatalog(cat.id, { subtitle: e.target.value })}
                            placeholder="Descripción breve"
                            className="w-full rounded-xl border border-[#23232A]/15 bg-[#FFFDF7] px-3 py-2 text-xs text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#5C5B66] mb-1">
                            URL de Canva (web)
                          </label>
                          <input
                            type="url"
                            value={cat.canvaUrl}
                            onChange={(e) => updateCatalog(cat.id, { canvaUrl: e.target.value })}
                            placeholder="https://www.canva.com/design/..."
                            className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3 py-2 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-[#5C5B66]">
                            Catálogo en PDF (enlace o archivo)
                          </label>
                          <input
                            type="url"
                            value={cat.pdfUrl}
                            onChange={(e) => updateCatalog(cat.id, { pdfUrl: e.target.value })}
                            placeholder="https://ejemplo.com/catalogo-escolar-2027.pdf"
                            className="w-full rounded-xl border border-[#23232A]/15 bg-white px-3 py-2 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                          />

                          <div className="flex flex-wrap items-center gap-2">
                            <label className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F7F1FC] hover:bg-[#D3B6F2]/50 text-[#23232A] px-3 py-1.5 rounded-full cursor-pointer">
                              <FileText className="w-3.5 h-3.5 text-[#D63B88]" />
                              <span>Subir PDF local</span>
                              <input
                                type="file"
                                accept="application/pdf"
                                onChange={(e) => {
                                  void handlePdfUpload(cat.id, e.target.files?.[0]);
                                  e.target.value = '';
                                }}
                                className="sr-only"
                              />
                            </label>

                            {cat.pdfDataUrl && (
                              <span className="inline-flex items-center gap-1.5 text-xs text-[#145850] font-semibold">
                                <span className="truncate max-w-[170px]">
                                  {cat.pdfName || 'PDF adjunto'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateCatalog(cat.id, { pdfDataUrl: undefined, pdfName: '' })
                                  }
                                  className="text-[#D63B88] hover:underline cursor-pointer"
                                >
                                  Quitar
                                </button>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'general' && (
                <div className="space-y-5">
                  {/* Logo */}
                  <div className="rounded-2xl bg-white border border-[#23232A]/12 p-4 space-y-3">
                    <p className="text-sm font-bold text-[#23232A]">
                      Logo de Killa Estudio Creativo
                    </p>
                    <p className="text-xs text-[#5C5B66]">
                      Sube tu logo en PNG o SVG para mostrarlo en el encabezado y pie de página.
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => logoInputRef.current?.click()}
                        className="inline-flex items-center gap-2 bg-[#F7F1FC] hover:bg-[#D3B6F2]/50 text-[#23232A] font-semibold text-sm px-4 py-2 rounded-full cursor-pointer"
                      >
                        <ImagePlus className="w-4 h-4 text-[#D63B88]" />
                        <span>Subir logo (PNG/SVG)</span>
                      </button>

                      {draft.logoDataUrl && (
                        <button
                          type="button"
                          onClick={() => setDraft((prev) => ({ ...prev, logoDataUrl: '' }))}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D63B88] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Usar logo por defecto</span>
                        </button>
                      )}

                      <input
                        ref={logoInputRef}
                        type="file"
                        accept="image/png,image/svg+xml,image/webp,image/jpeg"
                        onChange={(e) => {
                          void handleLogoUpload(e.target.files?.[0]);
                          e.target.value = '';
                        }}
                        className="sr-only"
                      />
                    </div>

                    {draft.logoDataUrl && (
                      <div className="p-3 rounded-xl bg-[#FFFDF7] border border-[#23232A]/10 inline-flex">
                        <img
                          src={draft.logoDataUrl}
                          alt="Vista previa de logo"
                          className="h-12 w-auto object-contain"
                        />
                      </div>
                    )}
                  </div>

                  {/* WhatsApp */}
                  <div className="rounded-2xl bg-white border border-[#23232A]/12 p-4 space-y-2.5">
                    <label
                      htmlFor="cfg-whatsapp"
                      className="block text-sm font-bold text-[#23232A]"
                    >
                      Número de WhatsApp (Perú)
                    </label>
                    <input
                      id="cfg-whatsapp"
                      type="tel"
                      value={draft.whatsappNumber}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                      }
                      placeholder="963123070"
                      className="w-full rounded-xl border border-[#23232A]/15 bg-[#FFFDF7] px-3.5 py-2.5 text-sm font-semibold text-[#23232A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                    />
                    <p className="text-xs text-[#5C5B66] tabular-nums">
                      Se abrirá como: +51 {formatWhatsAppDisplay(draft.whatsappNumber)}
                    </p>
                  </div>

                  {/* Textos del Hero */}
                  <div className="rounded-2xl bg-white border border-[#23232A]/12 p-4 space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-[#5C5B66] mb-1">
                        Título de campaña
                      </label>
                      <input
                        type="text"
                        value={draft.campaignTitle}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, campaignTitle: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#23232A]/15 bg-[#FFFDF7] px-3 py-2 text-sm font-bold text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#5C5B66] mb-1">
                        Subtítulo principal
                      </label>
                      <input
                        type="text"
                        value={draft.campaignSubtitle}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, campaignSubtitle: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#23232A]/15 bg-[#FFFDF7] px-3 py-2 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#5C5B66] mb-1">
                        Banner de entrega
                      </label>
                      <input
                        type="text"
                        value={draft.deliveryBanner}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, deliveryBanner: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#23232A]/15 bg-[#FFFDF7] px-3 py-2 text-sm text-[#23232A] focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                      />
                    </div>
                  </div>

                  {/* Protección opcional por PIN */}
                  <div className="rounded-2xl bg-white border border-[#23232A]/12 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#23232A]">
                          Pedir PIN al abrir configuración
                        </p>
                        <p className="text-xs text-[#5C5B66]">
                          Útil si compartes la misma pantalla con otras personas
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={draft.editPinEnabled}
                        onClick={() =>
                          setDraft((prev) => ({ ...prev, editPinEnabled: !prev.editPinEnabled }))
                        }
                        className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors cursor-pointer shrink-0 ${
                          draft.editPinEnabled ? 'bg-[#F252A2]' : 'bg-[#D6D2DC]'
                        }`}
                      >
                        <span
                          className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                            draft.editPinEnabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                    {draft.editPinEnabled && (
                      <input
                        type="text"
                        value={draft.editPin}
                        onChange={(e) => setDraft((prev) => ({ ...prev, editPin: e.target.value }))}
                        placeholder="Ej. 2027"
                        className="w-40 rounded-xl border border-[#23232A]/15 bg-[#FFFDF7] px-3 py-2 text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F252A2]"
                      />
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'backup' && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-white border border-[#23232A]/12 p-4 space-y-3">
                    <p className="text-sm font-bold text-[#23232A]">
                      Respaldo en archivo JSON
                    </p>
                    <p className="text-xs text-[#5C5B66] leading-relaxed">
                      Como todo se guarda en este navegador (uso actual aproximado:{' '}
                      <strong className="tabular-nums text-[#23232A]">{storageKb} KB</strong>), exporta un respaldo periódicamente para trasladar tus fotos y enlaces de Canva a otro equipo o celular.
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={onExportBackup}
                        className="inline-flex items-center gap-2 bg-[#23232A] hover:bg-[#383844] text-white font-semibold text-sm px-4 py-2.5 rounded-full cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Exportar respaldo JSON</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => importInputRef.current?.click()}
                        className="inline-flex items-center gap-2 bg-[#E1F7F4] hover:bg-[#c7eee9] text-[#145850] font-semibold text-sm px-4 py-2.5 rounded-full cursor-pointer"
                      >
                        <Upload className="w-4 h-4" />
                        <span>Importar JSON</span>
                      </button>
                      <input
                        ref={importInputRef}
                        type="file"
                        accept="application/json,.json"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onImportBackupFile(file);
                          e.target.value = '';
                        }}
                        className="sr-only"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Pie fijo para guardar */}
            <div className="px-6 py-4 border-t border-[#23232A]/10 bg-white flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#5C5B66] hover:bg-[#23232A]/6 cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Guardar cambios</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
