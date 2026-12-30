import { FilterCategory, PackCategory, PackItem, PastelTone, StudioSettings } from './types';

export const STORAGE_KEYS = {
  settings: 'killa_estudio_settings_v1',
  packs: 'killa_estudio_packs_v1',
} as const;

export const CATEGORY_OPTIONS: { id: PackCategory; label: string; shortLabel: string; tone: PastelTone }[] = [
  { id: 'packs-etiquetas', label: 'Packs de etiquetas', shortLabel: 'Packs', tone: 'bubblegum' },
  { id: 'nombre-grado', label: 'Nombre + grado', shortLabel: 'Nombre + grado', tone: 'mint' },
  { id: 'tematicos', label: 'Temáticos', shortLabel: 'Temáticos', tone: 'lilac' },
  { id: 'llavero-3d', label: 'Con llavero/3D', shortLabel: 'Llavero / 3D', tone: 'sun' },
];

export const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  ...CATEGORY_OPTIONS.map((c) => ({ id: c.id, label: c.label })),
];

export const PASTEL_STYLES: Record<
  PastelTone,
  { bg: string; hover: string; accent: string; text: string; badgeBg: string; border: string }
> = {
  bubblegum: {
    bg: 'bg-[#F59AC6]',
    hover: 'hover:bg-[#F187BA]',
    accent: 'text-[#8F1E57]',
    text: 'text-[#23232A]',
    badgeBg: 'bg-[#FFE4F1]',
    border: 'border-[#E682B3]',
  },
  mint: {
    bg: 'bg-[#6DC2B8]',
    hover: 'hover:bg-[#5DB4A9]',
    accent: 'text-[#145850]',
    text: 'text-[#23232A]',
    badgeBg: 'bg-[#E1F7F4]',
    border: 'border-[#54ACA2]',
  },
  lilac: {
    bg: 'bg-[#D3B6F2]',
    hover: 'hover:bg-[#C6A3EB]',
    accent: 'text-[#4B2770]',
    text: 'text-[#23232A]',
    badgeBg: 'bg-[#F2EAFC]',
    border: 'border-[#B996E0]',
  },
  purple: {
    bg: 'bg-[#CE8CE0]',
    hover: 'hover:bg-[#C176D5]',
    accent: 'text-[#4E1B5C]',
    text: 'text-[#23232A]',
    badgeBg: 'bg-[#F6E6FB]',
    border: 'border-[#B872CC]',
  },
  sun: {
    bg: 'bg-[#FAD153]',
    hover: 'hover:bg-[#F7C52D]',
    accent: 'text-[#6D4C00]',
    text: 'text-[#23232A]',
    badgeBg: 'bg-[#FFF5D1]',
    border: 'border-[#E4B834]',
  },
};

export const HERO_IMAGE_PATH = '/assets/aistudio/1_745732e4.png';

export const DEFAULT_LOGO_PATH = '/assets/aistudio/logo_killa_rosa_b482bd8a.png';

export const DEFAULT_SETTINGS: StudioSettings = {
  brandName: 'Killa Estudio Creativo',
  campaignTitle: 'Campaña Escolar 2027',
  campaignSubtitle: 'Etiquetas y Packs Escolares Personalizados',
  deliveryBanner: 'Delivery a todo Lima y envíos a provincia',
  whatsappNumber: '963123070',
  logoDataUrl: '',
  editPinEnabled: false,
  editPin: '2027',
  catalogs: [
    {
      id: 'cat-general',
      title: 'Catálogo Escolar 2027',
      subtitle: 'Packs completos de etiquetas troqueladas para cuadernos, libros y útiles',
      tone: 'bubblegum',
      canvaUrl: '',
      pdfUrl: '',
      pdfName: '',
    },
  ],
};

export const SAMPLE_PACKS: PackItem[] = [];
