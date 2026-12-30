/**
 * Tipos de datos principales para Killa Estudio Creativo — Campaña Escolar 2027.
 */

export type PackCategory =
  | 'packs-etiquetas'
  | 'nombre-grado'
  | 'tematicos'
  | 'llavero-3d';

export type FilterCategory = 'todos' | PackCategory;

export type PastelTone = 'bubblegum' | 'mint' | 'lilac' | 'purple' | 'sun';

export interface PackItem {
  id: string;
  title: string;
  category: PackCategory;
  gradeLabel: string;
  description: string;
  priceRef?: string;
  imageDataUrl: string;
  createdAt: string;
  isSample?: boolean;
  isBuiltin?: boolean;
}

export interface CatalogItem {
  id: string;
  title: string;
  subtitle: string;
  tone: PastelTone;
  canvaUrl: string;
  pdfUrl: string;
  pdfName: string;
  pdfDataUrl?: string;
}

export interface CatalogPreviewPage {
  id: string;
  title: string;
  imageUrl: string;
}

export interface StudioSettings {
  brandName: string;
  campaignTitle: string;
  campaignSubtitle: string;
  deliveryBanner: string;
  whatsappNumber: string;
  logoDataUrl: string;
  catalogs: CatalogItem[];
  editPinEnabled: boolean;
  editPin: string;
}

export interface BackupPayload {
  version: number;
  exportedAt: string;
  settings: StudioSettings;
  packs: PackItem[];
}

export interface ToastMessage {
  id: string;
  kind: 'success' | 'info' | 'error';
  text: string;
}
