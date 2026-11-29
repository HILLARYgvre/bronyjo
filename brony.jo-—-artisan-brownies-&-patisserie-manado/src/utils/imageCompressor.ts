export interface CompressedImageResult {
  dataUrl: string;
  originalBytes: number;
  compressedBytes: number;
  width: number;
  height: number;
}

const MAX_INPUT_BYTES = 15 * 1024 * 1024; // 15 MB safety limit
const MAX_DIMENSION = 720;
const FALLBACK_DIMENSION = 520;
const TARGET_DATA_URL_LENGTH = 135000; // ~98 KB binary
const HARD_MAX_DATA_URL_LENGTH = 190000; // Strictly under 200,000 Firestore rule limit

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

function estimateBase64Bytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) return dataUrl.length;
  const base64Length = dataUrl.length - (commaIdx + 1);
  return Math.round((base64Length * 3) / 4);
}

function loadImageElement(objectUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error('File foto tidak dapat dibaca. Gunakan format JPG, PNG, atau WebP.'));
    img.src = objectUrl;
  });
}

function renderCompressedCanvas(
  img: HTMLImageElement,
  maxSide: number,
  mimeType: 'image/webp' | 'image/jpeg',
  quality: number
): { dataUrl: string; width: number; height: number } {
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser tidak mendukung kompresi gambar.');
  }

  if (mimeType === 'image/jpeg') {
    ctx.fillStyle = '#fdf9f2';
    ctx.fillRect(0, 0, width, height);
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, width, height);

  const dataUrl = canvas.toDataURL(mimeType, quality);
  return { dataUrl, width, height };
}

export async function compressMenuImage(
  file: File
): Promise<CompressedImageResult> {
  if (!ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
    throw new Error('Format foto harus JPG, PNG, atau WebP.');
  }

  if (file.size > MAX_INPUT_BYTES) {
    throw new Error('Ukuran file asli maksimal 15 MB.');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(objectUrl);

    const attempts: Array<{
      maxSide: number;
      mime: 'image/webp' | 'image/jpeg';
      quality: number;
    }> = [
      { maxSide: MAX_DIMENSION, mime: 'image/webp', quality: 0.8 },
      { maxSide: MAX_DIMENSION, mime: 'image/webp', quality: 0.68 },
      { maxSide: MAX_DIMENSION, mime: 'image/webp', quality: 0.56 },
      { maxSide: FALLBACK_DIMENSION, mime: 'image/webp', quality: 0.55 },
      { maxSide: MAX_DIMENSION, mime: 'image/jpeg', quality: 0.72 },
      { maxSide: FALLBACK_DIMENSION, mime: 'image/jpeg', quality: 0.6 },
      { maxSide: FALLBACK_DIMENSION, mime: 'image/jpeg', quality: 0.48 },
    ];

    let bestResult: { dataUrl: string; width: number; height: number } | null =
      null;

    for (const attempt of attempts) {
      const candidate = renderCompressedCanvas(
        img,
        attempt.maxSide,
        attempt.mime,
        attempt.quality
      );

      // Some browsers fall back to image/png if webp encoding isn't supported
      const validFormat =
        candidate.dataUrl.startsWith(`data:${attempt.mime};base64,`);
      if (!validFormat) {
        continue;
      }

      if (
        !bestResult ||
        candidate.dataUrl.length < bestResult.dataUrl.length
      ) {
        bestResult = candidate;
      }

      if (candidate.dataUrl.length <= TARGET_DATA_URL_LENGTH) {
        bestResult = candidate;
        break;
      }
    }

    if (!bestResult || bestResult.dataUrl.length > HARD_MAX_DATA_URL_LENGTH) {
      throw new Error(
        'Foto masih terlalu besar setelah dikompres. Coba pilih foto dengan resolusi lebih kecil.'
      );
    }

    return {
      dataUrl: bestResult.dataUrl,
      originalBytes: file.size,
      compressedBytes: estimateBase64Bytes(bestResult.dataUrl),
      width: bestResult.width,
      height: bestResult.height,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
