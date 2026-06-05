export type ExtractedItem = {
  name: string;
  quantity: number;
  price: number;
};

export type ExtractedReceipt = {
  storeName: string;
  purchaseDate: string | null;
  total: number | null;
  currency: string | null;
  items: ExtractedItem[];
  warrantyExpiresAt: string | null;
  warrantyMonths: number | null;
  returnDeadlineAt: string | null;
  returnDays: number | null;
};

function getApiBase(): string {
  const base = process.env.EXPO_PUBLIC_LANO_API_BASE;
  if (!base) {
    throw new Error(
      'EXPO_PUBLIC_LANO_API_BASE is not set. Add it to .env (your laptop LAN IP for dev) and restart Metro.',
    );
  }
  return base.replace(/\/$/, '');
}

export async function extractFromImage(
  imageUri: string,
): Promise<ExtractedReceipt> {
  const url = `${getApiBase()}/api/ocr/receipt`;

  const form = new FormData();
  form.append('image', {
    uri: imageUri,
    type: 'image/jpeg',
    name: 'receipt.jpg',
  } as unknown as Blob);

  const response = await fetch(url, {
    method: 'POST',
    body: form,
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `Lano OCR ${response.status}: ${body.slice(0, 200) || 'no body'}`,
    );
  }

  const data = (await response.json()) as unknown;
  return normalize(data);
}

function normalize(raw: unknown): ExtractedReceipt {
  if (typeof raw !== 'object' || raw === null) return emptyExtraction();
  const obj = raw as Record<string, unknown>;
  return {
    storeName: typeof obj.storeName === 'string' ? obj.storeName : '',
    purchaseDate: isoDate(obj.purchaseDate),
    total:
      typeof obj.total === 'number' && Number.isFinite(obj.total)
        ? obj.total
        : null,
    currency:
      typeof obj.currency === 'string' && /^[A-Za-z]{3}$/.test(obj.currency)
        ? obj.currency.toUpperCase()
        : null,
    items: Array.isArray(obj.items) ? obj.items.flatMap(normalizeItem) : [],
    warrantyExpiresAt: isoDate(obj.warrantyExpiresAt),
    warrantyMonths: positiveInt(obj.warrantyMonths),
    returnDeadlineAt: isoDate(obj.returnDeadlineAt),
    returnDays: positiveInt(obj.returnDays),
  };
}

function isoDate(raw: unknown): string | null {
  return typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : null;
}

function positiveInt(raw: unknown): number | null {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return null;
  const rounded = Math.round(raw);
  return rounded > 0 ? rounded : null;
}

function normalizeItem(raw: unknown): ExtractedItem[] {
  if (typeof raw !== 'object' || raw === null) return [];
  const r = raw as Record<string, unknown>;
  const name = typeof r.name === 'string' ? r.name.trim() : '';
  const quantity =
    typeof r.quantity === 'number' && Number.isFinite(r.quantity)
      ? r.quantity
      : 1;
  const price =
    typeof r.price === 'number' && Number.isFinite(r.price) ? r.price : 0;
  if (!name) return [];
  return [{ name, quantity, price }];
}

function emptyExtraction(): ExtractedReceipt {
  return {
    storeName: '',
    purchaseDate: null,
    total: null,
    currency: null,
    items: [],
    warrantyExpiresAt: null,
    warrantyMonths: null,
    returnDeadlineAt: null,
    returnDays: null,
  };
}
