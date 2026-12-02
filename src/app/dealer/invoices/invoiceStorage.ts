import { INVOICES_DATA, type InvoiceRecord } from "../dealerData";

const STORAGE_KEY = "wz_dealer_invoices_v1";

export function getStoredInvoices(): InvoiceRecord[] {
  if (typeof window === "undefined") return INVOICES_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INVOICES_DATA;
    const parsed = JSON.parse(raw) as InvoiceRecord[];
    return Array.isArray(parsed) ? parsed : INVOICES_DATA;
  } catch {
    return INVOICES_DATA;
  }
}

export function saveStoredInvoices(items: InvoiceRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function upsertStoredInvoice(record: InvoiceRecord): InvoiceRecord[] {
  const current = getStoredInvoices();
  const idx = current.findIndex((item) => item.id === record.id);
  const next =
    idx >= 0
      ? current.map((item, i) => (i === idx ? record : item))
      : [record, ...current];
  saveStoredInvoices(next);
  return next;
}

export function deleteStoredInvoice(id: string): InvoiceRecord[] {
  const next = getStoredInvoices().filter((item) => item.id !== id);
  saveStoredInvoices(next);
  return next;
}

export function generateNextInvoiceIds(items: InvoiceRecord[]): {
  id: string;
  invoiceNo: string;
} {
  const maxId = items.reduce((max, item) => {
    const match = item.id.match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1], 10) : 100;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 100);
  const maxNo = items.reduce((max, item) => {
    const match = item.invoiceNo.match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1], 10) : 890;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 890);

  return {
    id: `INV-${maxId + 1}`,
    invoiceNo: `INV-2024-${String(maxNo + 1).padStart(4, "0")}`,
  };
}
