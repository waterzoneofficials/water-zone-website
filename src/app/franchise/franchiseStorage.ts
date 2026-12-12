import {
  INITIAL_FRANCHISE_CUSTOMERS,
  INITIAL_FRANCHISE_FOLLOWUPS,
  INITIAL_FRANCHISE_IMAGES,
  INITIAL_FRANCHISE_INSTALLATIONS,
  INITIAL_FRANCHISE_INVOICES,
  INITIAL_PURCHASE_HISTORY,
  type CustomerRecord,
  type FollowupRecord,
  type FranchiseImageItem,
  type InstallationRecord,
  type InvoiceRecord,
  type PurchaseHistoryRecord,
} from "./franchiseData";

export const FRANCHISE_AUTH_KEY = "wz_franchise_auth";
export const FRANCHISE_ROLE_KEY = "wz_franchise_role";
export const FRANCHISE_USER_EMAIL_KEY = "wz_franchise_email";

export function isFranchiseAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return (
      window.sessionStorage.getItem(FRANCHISE_AUTH_KEY) === "true" &&
      window.sessionStorage.getItem(FRANCHISE_ROLE_KEY) === "franchise"
    );
  } catch {
    return false;
  }
}

export function setFranchiseSession(email: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(FRANCHISE_AUTH_KEY, "true");
    window.sessionStorage.setItem(FRANCHISE_ROLE_KEY, "franchise");
    window.sessionStorage.setItem(FRANCHISE_USER_EMAIL_KEY, email);
  } catch {
    // ignore storage errors
  }
}

export function clearFranchiseSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(FRANCHISE_AUTH_KEY);
    window.sessionStorage.removeItem(FRANCHISE_ROLE_KEY);
    window.sessionStorage.removeItem(FRANCHISE_USER_EMAIL_KEY);
  } catch {
    // ignore storage errors
  }
}

function createCollectionStore<T extends { id: string }>(
  storageKey: string,
  initialData: T[]
) {
  function getAll(): T[] {
    if (typeof window === "undefined") return initialData;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return initialData;
      const parsed = JSON.parse(raw) as T[];
      return Array.isArray(parsed) ? parsed : initialData;
    } catch {
      return initialData;
    }
  }

  function saveAll(items: T[]): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }

  function upsert(record: T): T[] {
    const current = getAll();
    const idx = current.findIndex((item) => item.id === record.id);
    const next =
      idx >= 0
        ? current.map((item, i) => (i === idx ? record : item))
        : [record, ...current];
    saveAll(next);
    return next;
  }

  function remove(id: string): T[] {
    const next = getAll().filter((item) => item.id !== id);
    saveAll(next);
    return next;
  }

  return { getAll, saveAll, upsert, remove };
}

export function generateNextPrefixedId(
  items: { id: string }[],
  prefix: string,
  minBase: number,
  padLength = 0
): string {
  const maxNum = items.reduce((max, item) => {
    const match = item.id.match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1], 10) : minBase;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, minBase);
  const next = String(maxNum + 1);
  return `${prefix}${padLength > 0 ? next.padStart(padLength, "0") : next}`;
}

export const franchiseCustomersStore = createCollectionStore<CustomerRecord>(
  "wz_franchise_customers_v1",
  INITIAL_FRANCHISE_CUSTOMERS
);

export const franchiseFollowupsStore = createCollectionStore<FollowupRecord>(
  "wz_franchise_followups_v1",
  INITIAL_FRANCHISE_FOLLOWUPS
);

export const franchiseInstallationsStore =
  createCollectionStore<InstallationRecord>(
    "wz_franchise_installations_v1",
    INITIAL_FRANCHISE_INSTALLATIONS
  );

export const franchiseInvoicesStore = createCollectionStore<InvoiceRecord>(
  "wz_franchise_invoices_v1",
  INITIAL_FRANCHISE_INVOICES
);

export const franchiseImagesStore = createCollectionStore<FranchiseImageItem>(
  "wz_franchise_images_v1",
  INITIAL_FRANCHISE_IMAGES
);

export const franchisePurchasesStore =
  createCollectionStore<PurchaseHistoryRecord>(
    "wz_franchise_purchases_v1",
    INITIAL_PURCHASE_HISTORY
  );

export function generateNextFranchiseInvoiceNumbers(items: InvoiceRecord[]): {
  id: string;
  invoiceNo: string;
} {
  const id = generateNextPrefixedId(items, "FINV-", 100);
  const maxNo = items.reduce((max, item) => {
    const match = item.invoiceNo.match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1], 10) : 410;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 410);

  return {
    id,
    invoiceNo: `FINV-2024-${String(maxNo + 1).padStart(4, "0")}`,
  };
}
