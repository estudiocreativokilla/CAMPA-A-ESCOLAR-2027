import { DEFAULT_CANVA_URL, DEFAULT_SETTINGS, INITIAL_GALLERY_PACKS, STORAGE_KEYS } from '../constants';
import { BackupPayload, PackItem, StudioSettings } from '../types';

/**
 * Normaliza un número de teléfono peruano para WhatsApp (wa.me).
 * Si tiene 9 dígitos (ej. 963123070), antepone el código de país 51.
 */
export function normalizeWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '51963123070';
  if (digits.startsWith('51') && digits.length >= 11) return digits;
  if (digits.length === 9) return `51${digits}`;
  return digits;
}

export function formatWhatsAppDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  const local = digits.startsWith('51') && digits.length >= 11 ? digits.slice(2) : digits;
  if (local.length === 9) {
    return `${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
  }
  return raw.trim() || '963 123 070';
}

export function buildWhatsAppUrl(phoneRaw: string, message: string): string {
  const digits = normalizeWhatsAppDigits(phoneRaw);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Verifica que una URL externa use únicamente http/https para evitar esquemas inseguros.
 */
export function sanitizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withScheme);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function isSafePdfUrl(url?: string): boolean {
  if (!url) return false;
  if (url.startsWith('data:application/pdf;base64,')) return true;
  return Boolean(sanitizeExternalUrl(url));
}

export function loadSettings(): StudioSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.settings);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<StudioSettings>;
    const savedPrimary = Array.isArray(parsed.catalogs)
      ? parsed.catalogs.find((c) => c.id === 'cat-general') ?? parsed.catalogs[0]
      : undefined;
    const primaryCatalog = savedPrimary
      ? {
          ...DEFAULT_SETTINGS.catalogs[0],
          ...savedPrimary,
          canvaUrl: savedPrimary.canvaUrl?.trim() || DEFAULT_CANVA_URL,
        }
      : DEFAULT_SETTINGS.catalogs[0];
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      catalogs: [primaryCatalog],
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: StudioSettings): { ok: boolean; error?: string } {
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'No hay espacio suficiente en el navegador para guardar este archivo. Prueba con una imagen o PDF más liviano, o enlázalo por URL.',
    };
  }
}

export function loadPacks(): PackItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.packs);
    if (!raw) return INITIAL_GALLERY_PACKS;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return INITIAL_GALLERY_PACKS;
    const customLocal = (parsed as PackItem[]).filter(
      (item) => !item.isSample && !item.isBuiltin
    );
    return [...customLocal, ...INITIAL_GALLERY_PACKS];
  } catch {
    return INITIAL_GALLERY_PACKS;
  }
}

export function savePacks(packs: PackItem[]): { ok: boolean; error?: string } {
  try {
    localStorage.setItem(STORAGE_KEYS.packs, JSON.stringify(packs));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'El almacenamiento local llegó a su límite. Exporta un respaldo JSON y elimina fotos antiguas o sube imágenes más ligeras.',
    };
  }
}

/**
 * Redimensiona y comprime imágenes en el navegador para mantener buena nitidez
 * sin agotar el espacio disponible en localStorage.
 */
export function compressImageFile(
  file: File,
  maxDimension = 1200,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer el archivo seleccionado.'));
    reader.onload = () => {
      const result = reader.result as string;
      // SVG logos are kept intact without rasterizing
      if (file.type === 'image/svg+xml') {
        resolve(result);
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('El archivo no parece ser una imagen válida.'));
      img.onload = () => {
        const { width, height } = img;
        let targetW = width;
        let targetH = height;

        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            targetW = maxDimension;
            targetH = Math.round((height * maxDimension) / width);
          } else {
            targetH = maxDimension;
            targetW = Math.round((width * maxDimension) / height);
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }

        ctx.drawImage(img, 0, 0, targetW, targetH);
        const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const dataUrl =
          outputType === 'image/png' && file.size < 250_000
            ? canvas.toDataURL('image/png')
            : canvas.toDataURL('image/webp', quality);
        resolve(dataUrl);
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
    reader.onload = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}

export function exportBackupJson(settings: StudioSettings, packs: PackItem[]): void {
  const payload: BackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    settings,
    packs,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `killa-estudio-respaldo-${dateStamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseBackupJson(rawText: string): BackupPayload {
  const data = JSON.parse(rawText) as Partial<BackupPayload>;
  if (!data || typeof data !== 'object' || !data.settings || !Array.isArray(data.packs)) {
    throw new Error('El archivo JSON no tiene el formato de respaldo de Killa Estudio Creativo.');
  }
  const mergedSettings: StudioSettings = {
    ...DEFAULT_SETTINGS,
    ...data.settings,
    catalogs:
      Array.isArray(data.settings.catalogs) && data.settings.catalogs.length > 0
        ? data.settings.catalogs
        : DEFAULT_SETTINGS.catalogs,
  };
  const validPacks = data.packs.filter(
    (item): item is PackItem =>
      Boolean(item && typeof item.id === 'string' && typeof item.title === 'string' && typeof item.imageDataUrl === 'string')
  );
  return {
    version: data.version ?? 1,
    exportedAt: data.exportedAt ?? new Date().toISOString(),
    settings: mergedSettings,
    packs: validPacks,
  };
}

export function estimateStorageUsageKb(): number {
  try {
    let total = 0;
    for (const key of Object.values(STORAGE_KEYS)) {
      const value = localStorage.getItem(key);
      if (value) total += value.length * 2; // UTF-16 aproximado
    }
    return Math.round(total / 1024);
  } catch {
    return 0;
  }
}
