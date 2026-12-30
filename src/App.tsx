import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  MessageCircle,
  PackageCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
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
import { WhatsAppQuoteModal } from './components/WhatsAppQuoteModal';
import {
  DEFAULT_SETTINGS,
  HERO_IMAGE_PATH,
  INITIAL_GALLERY_PACKS,
} from './constants';
import { PackItem } from './types';
import { formatWhatsAppDisplay } from './utils/storage';

export default function App() {
  const settings = DEFAULT_SETTINGS;
  const packs = INITIAL_GALLERY_PACKS;

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [lightboxPack, setLightboxPack] = useState<PackItem | null>(null);
  const [quotePack, setQuotePack] = useState<PackItem | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const openQuoteModal = (pack: PackItem | null = null) => {
    setQuotePack(pack);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-[#23232A]">
      <Header
        brandName={settings.brandName}
        logoDataUrl={settings.logoDataUrl}
        onOpenQuote={() => openQuoteModal(null)}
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

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
            {/* Bloque principal centrado */}
            <div className="max-w-3xl mx-auto text-center space-y-5">
              <p className="font-hand text-2xl sm:text-3xl text-[#D63B88] leading-none">
                papelería creativa hecha con amor
              </p>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-[#23232A] text-balance">
                {settings.campaignTitle}
              </h1>

              <p className="text-lg sm:text-xl font-semibold text-[#5C5B66] leading-snug max-w-2xl mx-auto">
                {settings.campaignSubtitle}. Diseños coordinados para cuadernos, libros, lápices, tápers y mochilas listos para el primer día de clases.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <a
                  href="#catalogos"
                  className="inline-flex items-center gap-2 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold text-base px-6 py-3.5 rounded-full transition-colors sticker-shadow whitespace-nowrap"
                >
                  <BookOpen className="w-5 h-5 shrink-0" />
                  <span>Ver catálogo</span>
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

              {/* Banner inferior de delivery */}
              <div className="pt-2 flex justify-center">
                <div className="inline-flex items-center gap-3 bg-[#FAD153]/90 border-2 border-[#E4B834] text-[#23232A] rounded-2xl px-5 py-3 sticker-shadow">
                  <Truck className="w-5 h-5 shrink-0 text-[#6D4C00]" strokeWidth={2.2} />
                  <span className="font-display font-bold text-sm sm:text-base">
                    {settings.deliveryBanner}
                  </span>
                </div>
              </div>
            </div>

            {/* Banner principal panorámico debajo de delivery */}
            <div className="max-w-5xl mx-auto">
              <div className="relative w-full rounded-[28px] sm:rounded-[32px] overflow-hidden border-2 border-[#F59AC6]/70 bg-[#FF8FC9] sticker-shadow">
                {heroImgFailed ? (
                  <div className="aspect-[16/9] w-full flex flex-col items-center justify-center p-8 text-center bg-[#F7F1FC]">
                    <Sparkles className="w-10 h-10 text-[#F252A2] mb-2" />
                    <p className="font-display font-bold text-xl text-[#23232A]">
                      {settings.brandName}
                    </p>
                    <p className="text-sm text-[#5C5B66] mt-1">{settings.campaignSubtitle}</p>
                  </div>
                ) : (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Portada oficial Catálogo 2027 Regreso a Clases de Killa Estudio Creativo"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="block w-full h-auto object-contain"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        <LilacWaveDivider color="#F7F1FC" />

        {/* Sección de Catálogo (Canva) */}
        <CatalogSection catalogs={settings.catalogs} />

        <LilacWaveDivider flip color="#F7F1FC" />

        {/* Galería de trabajos anteriores */}
        <GallerySection
          packs={packs}
          onSelectPack={(pack) => setLightboxPack(pack)}
          onQuotePack={(pack) => openQuoteModal(pack)}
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
                  Revisa nuestro catálogo en Canva y guarda el modelo que más te guste para tu peque.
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
                  Pulsa cotizar para mandar por WhatsApp el pack, extras, nombre del estudiante, grado, temática y dirección o agencia Shalom.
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

      {/* Modales públicos */}
      <PackLightboxModal
        pack={lightboxPack}
        packs={packs}
        onClose={() => setLightboxPack(null)}
        onNavigate={(p) => setLightboxPack(p)}
        onQuote={(p) => openQuoteModal(p)}
      />

      <WhatsAppQuoteModal
        isOpen={quoteOpen}
        pack={quotePack}
        whatsappNumber={settings.whatsappNumber}
        brandName={settings.brandName}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
