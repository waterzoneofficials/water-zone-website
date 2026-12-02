import { INITIAL_CUSTOMERS, type CustomerRecord } from "../dealerData";

const STORAGE_KEY = "wz_dealer_customers_v1";

export function getStoredCustomers(): CustomerRecord[] {
  if (typeof window === "undefined") return INITIAL_CUSTOMERS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CUSTOMERS;
    const parsed = JSON.parse(raw) as CustomerRecord[];
    return Array.isArray(parsed) ? parsed : INITIAL_CUSTOMERS;
  } catch {
    return INITIAL_CUSTOMERS;
  }
}

export function saveStoredCustomers(customers: CustomerRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch {
    // ignore storage quota errors
  }
}

export function upsertStoredCustomer(record: CustomerRecord): CustomerRecord[] {
  const current = getStoredCustomers();
  const existsIndex = current.findIndex((c) => c.id === record.id);
  const next =
    existsIndex >= 0
      ? current.map((c, idx) => (idx === existsIndex ? record : c))
      : [record, ...current];
  saveStoredCustomers(next);
  return next;
}

export function deleteStoredCustomer(id: string): CustomerRecord[] {
  const next = getStoredCustomers().filter((c) => c.id !== id);
  saveStoredCustomers(next);
  return next;
}

export function generateNextCustomerId(customers: CustomerRecord[]): string {
  const maxNum = customers.reduce((max, c) => {
    const match = c.id.match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1], 10) : 100;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 100);
  return `WZ-CUS-${maxNum + 1}`;
}
