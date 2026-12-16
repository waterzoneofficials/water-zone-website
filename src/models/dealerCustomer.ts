export type DealerCustomerStatus = "active" | "inactive" | string;

/**
 * Request body for `POST /customers/add`.
 */
export interface AddCustomerPayload {
  customerName: string;
  contactNumber: string;
  email: string;
  alternateContactNumber?: string;
  address: string;
  status: DealerCustomerStatus;
}

/**
 * Request body for `POST /customers/update`.
 */
export interface UpdateCustomerPayload {
  customerId: number;
  customerName: string;
  contactNumber: string;
  email?: string;
  alternateContactNumber?: string;
  address: string;
  status: DealerCustomerStatus;
}

/**
 * Request body for `POST /customers/details` and `POST /customers/delete`.
 */
export interface CustomerIdPayload {
  customerId: number;
}

/**
 * Request body for `POST /customers/list`.
 */
export interface ListCustomersPayload {
  fromDate?: string;
  toDate?: string;
  status?: string;
}

/**
 * Request body for `POST /customers/search`.
 */
export interface SearchCustomersPayload {
  search: string;
  status?: string;
}

/**
 * Raw customer record returned by Customers API endpoints.
 */
export interface DealerCustomerJson {
  customerId?: number | string;
  id?: number | string;
  customerName?: string;
  name?: string;
  contactNumber?: string;
  phone?: string;
  email?: string;
  alternateContactNumber?: string;
  altContactNumber?: string;
  address?: string;
  location?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DealerCustomerListResponseJson {
  success?: boolean;
  statusCode?: number;
  message?: string;
  data?:
    | DealerCustomerJson[]
    | {
        customers?: DealerCustomerJson[];
        list?: DealerCustomerJson[];
        items?: DealerCustomerJson[];
        rows?: DealerCustomerJson[];
        data?: DealerCustomerJson[];
      }
    | null;
}

export interface DealerCustomerDetailsResponseJson {
  success?: boolean;
  statusCode?: number;
  message?: string;
  data?:
    | DealerCustomerJson
    | {
        customer?: DealerCustomerJson;
      }
    | null;
}

/**
 * Hydrated Customer entity model matching the Water Zone Customers API.
 */
export class DealerCustomer {
  customerId: number;
  customerName: string;
  contactNumber: string;
  email: string;
  alternateContactNumber: string;
  address: string;
  status: DealerCustomerStatus;
  createdAt: string;
  updatedAt: string;

  constructor(raw?: DealerCustomerJson | null) {
    const parsedId = Number(raw?.customerId ?? raw?.id ?? 0);
    this.customerId = Number.isFinite(parsedId) ? parsedId : 0;
    this.customerName =
      typeof raw?.customerName === "string"
        ? raw.customerName
        : typeof raw?.name === "string"
          ? raw.name
          : "";
    this.contactNumber =
      typeof raw?.contactNumber === "string"
        ? raw.contactNumber
        : typeof raw?.phone === "string"
          ? raw.phone
          : "";
    this.email = typeof raw?.email === "string" ? raw.email : "";
    this.alternateContactNumber =
      typeof raw?.alternateContactNumber === "string"
        ? raw.alternateContactNumber
        : typeof raw?.altContactNumber === "string"
          ? raw.altContactNumber
          : "";
    this.address =
      typeof raw?.address === "string"
        ? raw.address
        : typeof raw?.location === "string"
          ? raw.location
          : "";
    this.status =
      typeof raw?.status === "string" && raw.status.trim()
        ? raw.status.trim().toLowerCase()
        : "active";
    this.createdAt = typeof raw?.createdAt === "string" ? raw.createdAt : "";
    this.updatedAt = typeof raw?.updatedAt === "string" ? raw.updatedAt : "";
  }

  get isActive(): boolean {
    return this.status.toLowerCase() === "active";
  }

  toJSON(): DealerCustomerJson {
    return {
      customerId: this.customerId,
      customerName: this.customerName,
      contactNumber: this.contactNumber,
      email: this.email,
      alternateContactNumber: this.alternateContactNumber,
      address: this.address,
      status: this.status,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

function extractCustomerArray(
  data: DealerCustomerListResponseJson["data"]
): DealerCustomerJson[] {
  if (Array.isArray(data)) return data;
  if (!data || typeof data !== "object") return [];
  if (Array.isArray(data.customers)) return data.customers;
  if (Array.isArray(data.list)) return data.list;
  if (Array.isArray(data.items)) return data.items;
  if (Array.isArray(data.rows)) return data.rows;
  if (Array.isArray(data.data)) return data.data;
  return [];
}

/**
 * Response model constructed from `POST /customers/list` and `POST /customers/search`.
 */
export class DealerCustomerListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: DealerCustomer[];

  constructor(response?: DealerCustomerListResponseJson | null) {
    this.success = response?.success !== false;
    this.statusCode =
      typeof response?.statusCode === "number" ? response.statusCode : 200;
    this.message =
      typeof response?.message === "string" ? response.message : "";
    this.data = extractCustomerArray(response?.data).map(
      (item) => new DealerCustomer(item)
    );
  }
}

/**
 * Response model constructed from `POST /customers/details`, `/customers/add`, `/customers/update`, `/customers/delete`.
 */
export class DealerCustomerDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: DealerCustomer | null;

  constructor(response?: DealerCustomerDetailsResponseJson | null) {
    this.success = response?.success !== false;
    this.statusCode =
      typeof response?.statusCode === "number" ? response.statusCode : 200;
    this.message =
      typeof response?.message === "string" ? response.message : "";

    const rawData = response?.data;
    if (rawData && typeof rawData === "object") {
      const nested =
        "customer" in rawData && rawData.customer
          ? rawData.customer
          : (rawData as DealerCustomerJson);
      const hasCustomerShape =
        "customerId" in nested ||
        "id" in nested ||
        "customerName" in nested ||
        "name" in nested;
      this.data = hasCustomerShape ? new DealerCustomer(nested) : null;
    } else {
      this.data = null;
    }
  }
}
