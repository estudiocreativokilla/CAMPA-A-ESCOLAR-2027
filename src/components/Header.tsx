import React, { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { KillaLogo, TopFuchsiaArch } from './BrandDecorations';

interface HeaderProps {
  brandName: string;
  logoDataUrl: string;
  editMode: boolean;
  onOpenQuote: () => void;
  onOpenConfig: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  brandName,
  logoDataUrl,
  editMode,
  onOpenQuote,
  onOpenConfig,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-md border-b border-[#23232A]/8">
      <TopFuchsiaArch />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 md:h-[78px] flex items-center justify-between gap-6">
        {/* Zona 1: Logo / Marca */}
        <a
          href="#inicio"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F252A2] rounded-xl"
          aria-label={`Inicio ${brandName}`}
        >
          <KillaLogo logoDataUrl={logoDataUrl} brandName={brandName} />
        </a>

        {/* Zona 2: Enlaces de navegación */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-[15px] font-semibold text-[#5C5B66]"
        >
          <a
            href="#catalogos"
            className="hover:text-[#F252A2] transition-colors whitespace-nowrap shrink-0"
          >
            Catálogos
          </a>
          <a
            href="#galeria"
            className="hover:text-[#F252A2] transition-colors whitespace-nowrap shrink-0"
          >
            Galería
          </a>
          <a
            href="#como-pedir"
            className="hover:text-[#F252A2] transition-colors whitespace-nowrap shrink-0"
          >
            Cómo pedir
          </a>
          <button
            type="button"
            onClick={onOpenConfig}
            className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              editMode ? 'text-[#F252A2]' : 'hover:text-[#F252A2]'
            }`}
          >
            {editMode ? 'Configurar (activo)' : 'Configurar'}
          </button>
        </nav>

        {/* Zona 3: Acción principal */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center gap-2 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F252A2]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Cotizar</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F3ECFB] text-[#23232A] hover:bg-[#D3B6F2]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F252A2]"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#23232A]/8 bg-[#FFFDF7] px-4 py-4 space-y-2 shadow-lg">
          <a
            href="#catalogos"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-xl font-semibold text-[#23232A] hover:bg-[#FFE4F1] transition-colors"
          >
            Catálogos
          </a>
          <a
            href="#galeria"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-xl font-semibold text-[#23232A] hover:bg-[#E1F7F4] transition-colors"
          >
            Galería de packs
          </a>
          <a
            href="#como-pedir"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-xl font-semibold text-[#23232A] hover:bg-[#F2EAFC] transition-colors"
          >
            Cómo pedir
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConfig();
            }}
            className="w-full text-left py-2.5 px-3 rounded-xl font-semibold text-[#23232A] hover:bg-[#FFF5D1] transition-colors cursor-pointer"
          >
            {editMode ? 'Configuración (modo edición activo)' : 'Configuración y catálogos'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#F252A2] hover:bg-[#D63B88] text-white font-display font-semibold py-3 px-5 rounded-full transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Cotizar por WhatsApp</span>
          </button>
        </div>
      )}
    </header>
  );
};
