import { DEALER_IMAGES_DATA, type DealerImageItem } from "../dealerData";

const STORAGE_KEY = "wz_dealer_images_v1";

export function getStoredImages(): DealerImageItem[] {
  if (typeof window === "undefined") return DEALER_IMAGES_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEALER_IMAGES_DATA;
    const parsed = JSON.parse(raw) as DealerImageItem[];
    return Array.isArray(parsed) ? parsed : DEALER_IMAGES_DATA;
  } catch {
    return DEALER_IMAGES_DATA;
  }
}

export function saveStoredImages(items: DealerImageItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function upsertStoredImage(record: DealerImageItem): DealerImageItem[] {
  const current = getStoredImages();
  const idx = current.findIndex((item) => item.id === record.id);
  const next =
    idx >= 0
      ? current.map((item, i) => (i === idx ? record : item))
      : [record, ...current];
  saveStoredImages(next);
  return next;
}

export function deleteStoredImage(id: string): DealerImageItem[] {
  const next = getStoredImages().filter((item) => item.id !== id);
  saveStoredImages(next);
  return next;
}

export function generateNextImageId(items: DealerImageItem[]): string {
  const maxNum = items.reduce((max, item) => {
    const match = item.id.match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1], 10) : 0;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 6);
  return `IMG-${String(maxNum + 1).padStart(2, "0")}`;
}
