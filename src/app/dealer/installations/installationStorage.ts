import { INSTALLATION_QUEUE, type InstallationRecord } from "../dealerData";

const STORAGE_KEY = "wz_dealer_installations_v1";

export function getStoredInstallations(): InstallationRecord[] {
  if (typeof window === "undefined") return INSTALLATION_QUEUE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INSTALLATION_QUEUE;
    const parsed = JSON.parse(raw) as InstallationRecord[];
    return Array.isArray(parsed) ? parsed : INSTALLATION_QUEUE;
  } catch {
    return INSTALLATION_QUEUE;
  }
}

export function saveStoredInstallations(items: InstallationRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function upsertStoredInstallation(
  record: InstallationRecord
): InstallationRecord[] {
  const current = getStoredInstallations();
  const idx = current.findIndex((item) => item.id === record.id);
  const next =
    idx >= 0
      ? current.map((item, i) => (i === idx ? record : item))
      : [record, ...current];
  saveStoredInstallations(next);
  return next;
}

export function deleteStoredInstallation(id: string): InstallationRecord[] {
  const next = getStoredInstallations().filter((item) => item.id !== id);
  saveStoredInstallations(next);
  return next;
}

export function generateNextInstallationId(
  items: InstallationRecord[]
): string {
  const maxNum = items.reduce((max, item) => {
    const match = item.id.match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1], 10) : 900;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 900);
  return `INS-${maxNum + 1}`;
}
