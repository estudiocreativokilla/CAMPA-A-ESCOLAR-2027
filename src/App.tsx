import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  MessageCircle,
  PackageCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { AdminConfigDrawer } from './components/AdminConfigDrawer';
import {
  DaisyAccent,
  KillaLogo,
  LilacWaveDivider,
  StarAccent,
} from './components/BrandDecorations';
import { CatalogSection } from './components/CatalogSection';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { PackLightboxModal } from './components/PackLightboxModal';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { ToastBanner } from './components/ToastBanner';
import { UploadPackModal } from './components/UploadPackModal';
import { WhatsAppQuoteModal } from './components/WhatsAppQuoteModal';
import { HERO_IMAGE_PATH } from './constants';
import { CatalogItem, PackItem, StudioSettings, ToastMessage } from './types';
import {
  exportBackupJson,
  formatWhatsAppDisplay,
  loadPacks,
  loadSettings,
  parseBackupJson,
  savePacks,
  saveSettings,
} from './utils/storage';

export default function App() {
  const [settings, setSettings] = useState<StudioSettings>(() => loadSettings());
  const [packs, setPacks] = useState<PackItem[]>(() => loadPacks());
  const [editMode, setEditMode] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Modales y cajón de configuración
  const [configOpen, setConfigOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [lightboxPack, setLightboxPack] = useState<PackItem | null>(null);
  const [quotePack, setQuotePack] = useState<PackItem | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [previewPdfCatalog, setPreviewPdfCatalog] = useState<CatalogItem | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = (kind: ToastMessage['kind'], text: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, kind, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const handleSaveSettings = (next: StudioSettings): boolean => {
    const result = saveSettings(next);
    if (!result.ok) {
      notify('error', result.error ?? 'No se pudieron guardar los cambios.');
      return false;
    }
    setSettings(next);
    notify('success', 'Configuración guardada en este navegador.');
    return true;
  };

  const handleAddPacks = (newItems: PackItem[]) => {
    const next = [...newItems, ...packs];
    const result = savePacks(next);
    if (!result.ok) {
      notify('error', result.error ?? 'No se pudo guardar la imagen.');
      return;
    }
    setPacks(next);
    notify(
      'success',
      newItems.length === 1
        ? 'Pack agregado a la galería.'
        : `${newItems.length} packs agregados a la galería.`
    );
  };

  const handleDeletePack = (id: string) => {
    const next = packs.filter((p) => p.id !== id);
    const result = savePacks(next);
    if (!result.ok) {
      notify('error', result.error ?? 'No se pudo actualizar la galería.');
      return;
    }
    setPacks(next);
    notify('info', 'Pack eliminado de la galería.');
  };

  const handleExportBackup = () => {
    exportBackupJson(settings, packs);
    notify('success', 'Respaldo JSON descargado.');
  };

  const handleImportBackupFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = parseBackupJson(String(reader.result ?? ''));
        const sOk = saveSettings(parsed.settings);
        const pOk = savePacks(parsed.packs);
        if (!sOk.ok || !pOk.ok) {
          notify(
            'error',
            pOk.error || sOk.error || 'El respaldo supera el espacio disponible del navegador.'
          );
          return;
        }
        setSettings(parsed.settings);
        setPacks(parsed.packs);
        notify('success', `Respaldo importado (${parsed.packs.length} packs en galería).`);
      } catch (err) {
        notify(
          'error',
          err instanceof Error ? err.message : 'No se pudo leer el archivo JSON.'
        );
      }
    };
    reader.onerror = () => notify('error', 'No se pudo leer el archivo seleccionado.');
    reader.readAsText(file);
  };

  const openQuoteModal = (pack: PackItem | null = null) => {
    setQuotePack(pack);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-[#23232A]">
      <Header
        brandName={settings.brandName}
        logoDataUrl={settings.logoDataUrl}
        editMode={editMode}
        onOpenQuote={() => openQuoteModal(null)}
        onOpenConfig={() => setConfigOpen(true)}
      />

      <main className="flex-1">
        {/* Hero principal */}
        <section id="inicio" className="relative overflow-x-clip pt-10 pb-12 sm:pt-14 sm:pb-16">
          {/* Pequeñas flores/estrellas únicamente en esquinas */}
          <DaisyAccent
            className="pointer-events-none hidden md:block absolute top-8 right-10 w-11 h-11 opacity-80"
            petalColor="#F59AC6"
            centerColor="#FAD153"
          />
          <StarAccent
            className="pointer-events-none hidden md:block absolute bottom-14 left-8 w-7 h-7 opacity-85"
            color="#6DC2B8"
          />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Columna de texto */}
              <div className="lg:col-span-6 space-y-6">
                <p className="font-hand text-2xl sm:text-3xl text-[#D63B88] leading-none">
                  papelería creativa hecha con amor
                </p>

                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight text-[#23232A] text-balance">
                  {settings.campaignTitle}
                </h1>

                <p className="text-lg sm:text-xl font-semibold text-[#5C5B66] leading-snug max-w-xl">
                  {settings.campaignSubtitle}. Diseños coordinados para cuadernos, libros, lápices, tápers y mochilas listos para el primer día de clases.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#catalogos"
                    className="inline-flex items-center gap-2 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold text-base px-6 py-3.5 rounded-full transition-colors sticker-shadow whitespace-nowrap"
                  >
                    <BookOpen className="w-5 h-5 shrink-0" />
                    <span>Ver catálogos</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => openQuoteModal(null)}
                    className="inline-flex items-center gap-2 bg-[#6DC2B8] hover:bg-[#5DB4A9] text-[#23232A] font-display font-semibold text-base px-6 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>Cotizar por WhatsApp</span>
                  </button>
                </div>

                {/* Banner inferior de delivery solicitado */}
                <div className="pt-2">
                  <div className="inline-flex items-center gap-3 bg-[#FAD153]/90 border-2 border-[#E4B834] text-[#23232A] rounded-2xl px-5 py-3 sticker-shadow">
                    <Truck className="w-5 h-5 shrink-0 text-[#6D4C00]" strokeWidth={2.2} />
                    <span className="font-display font-bold text-sm sm:text-base">
                      {settings.deliveryBanner}
                    </span>
                  </div>
                </div>
              </div>

              {/* Columna de imagen principal */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[460px] rounded-[32px] overflow-hidden border-2 border-[#F59AC6]/70 bg-[#F7A8D2] sticker-shadow">
                  {heroImgFailed ? (
                    <div className="aspect-[4/5] w-full flex flex-col items-center justify-center p-8 text-center bg-[#F7F1FC]">
                      <Sparkles className="w-10 h-10 text-[#F252A2] mb-2" />
                      <p className="font-display font-bold text-xl text-[#23232A]">
                        {settings.brandName}
                      </p>
                      <p className="text-sm text-[#5C5B66] mt-1">{settings.campaignSubtitle}</p>
                    </div>
                  ) : (
                    <img
                      src={HERO_IMAGE_PATH}
                      alt="Portada oficial Catálogo 2027 Regreso a Clases — Etiquetas y Artículos Escolares de Killa Estudio Creativo"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="block w-full h-auto object-contain"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <LilacWaveDivider color="#F7F1FC" />

        {/* Sección de Catálogos (Canva / PDF) */}
        <CatalogSection
          catalogs={settings.catalogs}
          editMode={editMode}
          onPreviewPdf={(cat) => setPreviewPdfCatalog(cat)}
          onOpenConfig={() => setConfigOpen(true)}
        />

        <LilacWaveDivider flip color="#F7F1FC" />

        {/* Galería de trabajos anteriores */}
        <GallerySection
          packs={packs}
          editMode={editMode}
          onOpenUpload={() => setUploadOpen(true)}
          onSelectPack={(pack) => setLightboxPack(pack)}
          onQuotePack={(pack) => openQuoteModal(pack)}
          onDeletePack={handleDeletePack}
          onExportBackup={handleExportBackup}
          onImportBackupFile={handleImportBackupFile}
        />

        {/* Sección simple: Cómo pedir */}
        <section id="como-pedir" className="relative bg-[#F2EAFC]/55 py-16 md:py-20 border-t border-[#D3B6F2]/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="font-hand text-2xl text-[#D63B88] mb-1">súper fácil y rápido</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#23232A] tracking-tight">
                Cómo hacer tu pedido escolar
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#FFFDF7] rounded-3xl p-6 border border-[#23232A]/10 sticker-shadow space-y-2.5">
                <div className="w-11 h-11 rounded-2xl bg-[#FFE4F1] text-[#D63B88] flex items-center justify-center font-display font-bold text-lg tabular-nums">
                  1
                </div>
                <h3 className="font-display font-bold text-xl text-[#23232A]">
                  Elige tu pack y temática
                </h3>
                <p className="text-sm text-[#5C5B66] leading-relaxed">
                  Revisa nuestros catálogos en Canva o PDF y guarda el modelo que más te guste para tu peque.
                </p>
              </div>

              <div className="bg-[#FFFDF7] rounded-3xl p-6 border border-[#23232A]/10 sticker-shadow space-y-2.5">
                <div className="w-11 h-11 rounded-2xl bg-[#E1F7F4] text-[#145850] flex items-center justify-center font-display font-bold text-lg tabular-nums">
                  2
                </div>
                <h3 className="font-display font-bold text-xl text-[#23232A]">
                  Envíanos los datos
                </h3>
                <p className="text-sm text-[#5C5B66] leading-relaxed">
                  Pulsa cotizar para mandar por WhatsApp el nombre, grado, cantidad y si prefieres delivery en Lima o provincia.
                </p>
              </div>

              <div className="bg-[#FFFDF7] rounded-3xl p-6 border border-[#23232A]/10 sticker-shadow space-y-2.5">
                <div className="w-11 h-11 rounded-2xl bg-[#FFF5D1] text-[#6D4C00] flex items-center justify-center">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#23232A]">
                  Personalizamos y enviamos
                </h3>
                <p className="text-sm text-[#5C5B66] leading-relaxed">
                  Preparamos tus etiquetas con mucho cuidado y coordinamos el envío seguro hasta tu domicilio o agencia.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 bg-[#F59AC6]/40 border border-[#E682B3]/70 rounded-3xl p-6 sm:p-8">
              <div>
                <h3 className="font-display font-bold text-2xl text-[#23232A]">
                  ¿Lista para armar el pack de este año?
                </h3>
                <p className="text-sm sm:text-base text-[#23232A]/80 mt-1 tabular-nums">
                  Escríbenos directo al WhatsApp +51 {formatWhatsAppDisplay(settings.whatsappNumber)}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openQuoteModal(null)}
                className="inline-flex items-center gap-2 bg-[#23232A] hover:bg-[#383844] text-white font-display font-semibold px-6 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Cotizar ahora</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página limpio */}
      <footer className="bg-[#FFFDF7] border-t border-[#23232A]/10 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <KillaLogo logoDataUrl={settings.logoDataUrl} brandName={settings.brandName} compact />

          <div className="text-center sm:text-right space-y-1">
            <p className="text-sm font-semibold text-[#23232A]">
              {settings.brandName} · {settings.campaignTitle}
            </p>
            <p className="text-xs text-[#5C5B66] tabular-nums">
              {settings.deliveryBanner} · WhatsApp +51 {formatWhatsAppDisplay(settings.whatsappNumber)}
            </p>
          </div>
        </div>
      </footer>

      {/* Modales y panel de configuración */}
      <UploadPackModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onSavePacks={handleAddPacks}
      />

      <PackLightboxModal
        pack={lightboxPack}
        packs={packs}
        editMode={editMode}
        onClose={() => setLightboxPack(null)}
        onNavigate={(p) => setLightboxPack(p)}
        onQuote={(p) => openQuoteModal(p)}
        onDelete={handleDeletePack}
      />

      <WhatsAppQuoteModal
        isOpen={quoteOpen}
        pack={quotePack}
        whatsappNumber={settings.whatsappNumber}
        brandName={settings.brandName}
        onClose={() => setQuoteOpen(false)}
      />

      <PdfPreviewModal
        catalog={previewPdfCatalog}
        onClose={() => setPreviewPdfCatalog(null)}
      />

      <AdminConfigDrawer
        isOpen={configOpen}
        settings={settings}
        editMode={editMode}
        onToggleEditMode={setEditMode}
        onClose={() => setConfigOpen(false)}
        onSaveSettings={handleSaveSettings}
        onExportBackup={handleExportBackup}
        onImportBackupFile={handleImportBackupFile}
        onNotify={notify}
      />

      <ToastBanner
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}
