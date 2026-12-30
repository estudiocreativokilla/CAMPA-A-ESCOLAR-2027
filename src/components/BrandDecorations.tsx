import React from 'react';
import { DEFAULT_LOGO_PATH } from '../constants';

interface LogoProps {
  logoDataUrl?: string;
  brandName: string;
  compact?: boolean;
}

/**
 * Logo oficial de Killa Estudio Creativo con opción de reemplazarlo por otro
 * PNG/SVG desde el panel de configuración.
 */
export const KillaLogo: React.FC<LogoProps> = ({ logoDataUrl, brandName, compact = false }) => {
  const [imgError, setImgError] = React.useState(false);
  const activeSrc = logoDataUrl || DEFAULT_LOGO_PATH;

  React.useEffect(() => {
    setImgError(false);
  }, [activeSrc]);

  if (!imgError) {
    return (
      <img
        src={activeSrc}
        alt={brandName}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${compact ? 'h-10 sm:h-11' : 'h-11 sm:h-13'} w-auto max-w-[190px] object-contain`}
      />
    );
  }

  return (
    <span className="font-display font-bold tracking-tight leading-none text-[#23232A] whitespace-nowrap text-lg md:text-xl">
      Killa <span className="text-[#F252A2]">Estudio</span>
    </span>
  );
};

/**
 * Arco superior curvo en fucsia vibrante (#F252A2) inspirado en papelería creativa.
 */
export const TopFuchsiaArch: React.FC = () => (
  <div className="pointer-events-none w-full overflow-hidden leading-none" aria-hidden="true">
    <svg
      viewBox="0 0 1440 44"
      preserveAspectRatio="none"
      className="block w-full h-6 sm:h-8 md:h-10"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M0,0 L1440,0 L1440,14 C1120,44 320,44 0,14 Z" fill="#F252A2" />
    </svg>
  </div>
);

/**
 * Onda suave en lila para transiciones entre secciones.
 */
export const LilacWaveDivider: React.FC<{ flip?: boolean; color?: string }> = ({
  flip = false,
  color = '#F3ECFB',
}) => (
  <div
    className={`pointer-events-none w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className="block w-full h-8 sm:h-11 md:h-14"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0,28 C240,64 480,0 760,26 C1040,52 1260,8 1440,30 L1440,60 L0,60 Z"
        fill={color}
      />
    </svg>
  </div>
);

/**
 * Pequeñas flores y estrellas decorativas ubicadas únicamente en esquinas
 * para mantener el centro completamente limpio.
 */
export const DaisyAccent: React.FC<{ className?: string; petalColor?: string; centerColor?: string }> = ({
  className = 'w-10 h-10',
  petalColor = '#F59AC6',
  centerColor = '#FAD153',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <ellipse cx="24" cy="11" rx="5.5" ry="9" fill={petalColor} />
    <ellipse cx="24" cy="37" rx="5.5" ry="9" fill={petalColor} />
    <ellipse cx="11" cy="24" rx="9" ry="5.5" fill={petalColor} />
    <ellipse cx="37" cy="24" rx="9" ry="5.5" fill={petalColor} />
    <ellipse
      cx="14.8"
      cy="14.8"
      rx="5"
      ry="8"
      transform="rotate(-45 14.8 14.8)"
      fill={petalColor}
    />
    <ellipse
      cx="33.2"
      cy="33.2"
      rx="5"
      ry="8"
      transform="rotate(-45 33.2 33.2)"
      fill={petalColor}
    />
    <ellipse
      cx="33.2"
      cy="14.8"
      rx="8"
      ry="5"
      transform="rotate(-45 33.2 14.8)"
      fill={petalColor}
    />
    <ellipse
      cx="14.8"
      cy="33.2"
      rx="8"
      ry="5"
      transform="rotate(-45 14.8 33.2)"
      fill={petalColor}
    />
    <circle cx="24" cy="24" r="6.5" fill={centerColor} />
  </svg>
);

export const StarAccent: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-6 h-6',
  color = '#FAD153',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M16 2L19.6 11.4L29.5 12L21.9 18.4L24.4 28L16 22.7L7.6 28L10.1 18.4L2.5 12L12.4 11.4L16 2Z"
      fill={color}
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);
