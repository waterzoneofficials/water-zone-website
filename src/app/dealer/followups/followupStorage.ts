import { FOLLOWUP_ITEMS, type FollowupRecord } from "../dealerData";

const STORAGE_KEY = "wz_dealer_followups_v1";

export function getStoredFollowups(): FollowupRecord[] {
  if (typeof window === "undefined") return FOLLOWUP_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return FOLLOWUP_ITEMS;
    const parsed = JSON.parse(raw) as FollowupRecord[];
    return Array.isArray(parsed) ? parsed : FOLLOWUP_ITEMS;
  } catch {
    return FOLLOWUP_ITEMS;
  }
}

export function saveStoredFollowups(items: FollowupRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function upsertStoredFollowup(record: FollowupRecord): FollowupRecord[] {
  const current = getStoredFollowups();
  const existsIndex = current.findIndex((item) => item.id === record.id);
  const next =
    existsIndex >= 0
      ? current.map((item, idx) => (idx === existsIndex ? record : item))
      : [record, ...current];
  saveStoredFollowups(next);
  return next;
}

export function deleteStoredFollowup(id: string): FollowupRecord[] {
  const next = getStoredFollowups().filter((item) => item.id !== id);
  saveStoredFollowups(next);
  return next;
}

export function generateNextFollowupId(items: FollowupRecord[]): string {
  const maxNum = items.reduce((max, item) => {
    const match = item.id.match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1], 10) : 0;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 4);
  return `F-${String(maxNum + 1).padStart(2, "0")}`;
}
