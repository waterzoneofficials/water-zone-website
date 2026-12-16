import {
  DealerApiError,
  DealerLoginData,
  DealerLoginRequestPayload,
  DealerLoginResponse,
  DealerLoginResponseJson,
} from "@/models/dealerAuth";
import {
  AddCustomerPayload,
  DealerCustomerDetailsResponse,
  DealerCustomerDetailsResponseJson,
  DealerCustomerListResponse,
  DealerCustomerListResponseJson,
  ListCustomersPayload,
  SearchCustomersPayload,
  UpdateCustomerPayload,
} from "@/models/dealerCustomer";

export const DEALER_API_BASE_URL = "http://localhost:3003/api";

export const DEALER_API_ENDPOINTS = {
  LOGIN: "/users/dealer/login",
  CUSTOMERS_ADD: "/customers/add",
  CUSTOMERS_UPDATE: "/customers/update",
  CUSTOMERS_DETAILS: "/customers/details",
  CUSTOMERS_LIST: "/customers/list",
  CUSTOMERS_SEARCH: "/customers/search",
  CUSTOMERS_DELETE: "/customers/delete",
} as const;

const DEALER_TOKEN_KEY = "wz_dealer_token";
const DEALER_USER_ID_KEY = "wz_dealer_user_id";
const DEALER_AUTH_KEY = "wz_dealer_auth";

export interface DealerRequestOptions
  extends Omit<RequestInit, "body" | "headers"> {
  body?: unknown;
  headers?: HeadersInit;
  /** Skip attaching the Bearer token (e.g., login/public endpoints). */
  skipAuth?: boolean;
}

/**
 * Global API client for all Dealer portal endpoints.
 * Automatically persists the login token locally and attaches it as a
 * Bearer authorization header on subsequent requests.
 */
export class DealerApiService {
  private readonly baseUrl: string;

  constructor(baseUrl: string = DEALER_API_BASE_URL) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
  }

  private get isBrowser(): boolean {
    return typeof window !== "undefined";
  }

  /**
   * Retrieve the locally stored JWT/session token.
   */
  getToken(): string | null {
    if (!this.isBrowser) return null;
    try {
      return window.localStorage.getItem(DEALER_TOKEN_KEY);
    } catch {
      return null;
    }
  }

  /**
   * Retrieve the locally stored dealer userId.
   */
  getUserId(): number | null {
    if (!this.isBrowser) return null;
    try {
      const raw = window.localStorage.getItem(DEALER_USER_ID_KEY);
      if (!raw) return null;
      const parsed = Number(raw);
      return Number.isFinite(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  /**
   * Persist authenticated dealer credentials in localStorage (and sessionStorage auth flag).
   */
  setAuthSession(authData: DealerLoginData): void {
    if (!this.isBrowser) return;
    try {
      window.localStorage.setItem(DEALER_TOKEN_KEY, authData.token);
      window.localStorage.setItem(DEALER_USER_ID_KEY, String(authData.userId));
      window.localStorage.setItem(DEALER_AUTH_KEY, "true");
      window.sessionStorage.setItem(DEALER_AUTH_KEY, "true");
    } catch {
      // Ignore storage quota / privacy mode errors cleanly
    }
  }

  /**
   * Remove locally stored dealer credentials.
   */
  clearAuthSession(): void {
    if (!this.isBrowser) return;
    try {
      window.localStorage.removeItem(DEALER_TOKEN_KEY);
      window.localStorage.removeItem(DEALER_USER_ID_KEY);
      window.localStorage.removeItem(DEALER_AUTH_KEY);
      window.sessionStorage.removeItem(DEALER_AUTH_KEY);
    } catch {
      // Ignore storage access errors cleanly
    }
  }

  /**
   * Check whether a valid dealer token or active session flag exists locally.
   */
  isAuthenticated(): boolean {
    if (!this.isBrowser) return false;
    try {
      return (
        Boolean(this.getToken()) ||
        window.localStorage.getItem(DEALER_AUTH_KEY) === "true" ||
        window.sessionStorage.getItem(DEALER_AUTH_KEY) === "true"
      );
    } catch {
      return false;
    }
  }

  private buildUrl(endpoint: string): string {
    if (/^https?:\/\//i.test(endpoint)) {
      return endpoint;
    }
    const normalized = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    return `${this.baseUrl}${normalized}`;
  }

  /**
   * Execute an HTTP request against the Dealer backend, injecting the local Bearer token.
   */
  async request<T>(
    endpoint: string,
    options: DealerRequestOptions = {}
  ): Promise<T> {
    const {
      body,
      headers: customHeaders,
      skipAuth = false,
      method = "POST",
      ...rest
    } = options;

    const headers = new Headers(customHeaders);
    if (!headers.has("Accept")) {
      headers.set("Accept", "application/json");
    }

    const isFormData =
      typeof FormData !== "undefined" && body instanceof FormData;
    const resolvedBody: unknown =
      body === undefined && method === "POST" ? {} : body;
    let requestBody: BodyInit | undefined;
    if (resolvedBody !== undefined) {
      if (isFormData) {
        requestBody = resolvedBody as FormData;
      } else if (typeof resolvedBody === "string") {
        requestBody = resolvedBody;
      } else {
        requestBody = JSON.stringify(resolvedBody);
      }
    }

    if (
      requestBody !== undefined &&
      !isFormData &&
      !headers.has("Content-Type")
    ) {
      headers.set("Content-Type", "application/json");
    }

    if (!skipAuth && !headers.has("Authorization")) {
      const token = this.getToken();
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
    }

    let response: Response;
    try {
      response = await fetch(this.buildUrl(endpoint), {
        ...rest,
        method,
        headers,
        body: requestBody,
      });
    } catch (err) {
      throw new DealerApiError(
        0,
        "Unable to connect to the Water Zone API server. Please ensure the server is running.",
        err
      );
    }

    const rawText = await response.text();
    let parsed: unknown = null;
    if (rawText) {
      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = { message: rawText };
      }
    }

    const parsedObj =
      parsed && typeof parsed === "object"
        ? (parsed as Record<string, unknown>)
        : null;

    if (!response.ok || parsedObj?.success === false) {
      const statusCode =
        typeof parsedObj?.statusCode === "number"
          ? parsedObj.statusCode
          : response.status;
      const message =
        typeof parsedObj?.message === "string" && parsedObj.message.trim()
          ? parsedObj.message
          : `Request failed with status ${response.status}`;
      throw new DealerApiError(statusCode, message, parsed);
    }

    return parsed as T;
  }

  /**
   * All Water Zone Dealer APIs use the POST HTTP method.
   */
  post<T>(
    endpoint: string,
    body?: unknown,
    options?: Omit<DealerRequestOptions, "method" | "body">
  ): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "POST", body });
  }

  /**
   * Authenticate a dealer via POST /api/users/dealer/login, hydrate the
   * DealerLoginResponse model, and persist the returned token locally.
   */
  async login(
    payload: DealerLoginRequestPayload
  ): Promise<DealerLoginResponse> {
    const raw = await this.post<DealerLoginResponseJson>(
      DEALER_API_ENDPOINTS.LOGIN,
      payload,
      { skipAuth: true }
    );

    const model = new DealerLoginResponse(raw);
    if (!model.isAuthenticated) {
      throw new DealerApiError(
        model.statusCode || 401,
        model.message || "Authentication failed: login token was not returned.",
        raw
      );
    }

    this.setAuthSession(model.data);
    return model;
  }

  /**
   * Clear local dealer token and session state.
   */
  logout(): void {
    this.clearAuthSession();
  }

  /**
   * Create a new customer via POST /customers/add.
   */
  async addCustomer(
    payload: AddCustomerPayload
  ): Promise<DealerCustomerDetailsResponse> {
    const raw = await this.post<DealerCustomerDetailsResponseJson>(
      DEALER_API_ENDPOINTS.CUSTOMERS_ADD,
      payload
    );
    return new DealerCustomerDetailsResponse(raw);
  }

  /**
   * Update an existing customer via POST /customers/update.
   */
  async updateCustomer(
    payload: UpdateCustomerPayload
  ): Promise<DealerCustomerDetailsResponse> {
    const raw = await this.post<DealerCustomerDetailsResponseJson>(
      DEALER_API_ENDPOINTS.CUSTOMERS_UPDATE,
      payload
    );
    return new DealerCustomerDetailsResponse(raw);
  }

  /**
   * Fetch single customer details via POST /customers/details.
   */
  async getCustomerDetails(
    customerId: number
  ): Promise<DealerCustomerDetailsResponse> {
    const raw = await this.post<DealerCustomerDetailsResponseJson>(
      DEALER_API_ENDPOINTS.CUSTOMERS_DETAILS,
      { customerId }
    );
    return new DealerCustomerDetailsResponse(raw);
  }

  /**
   * List customers via POST /customers/list.
   */
  async listCustomers(
    payload: ListCustomersPayload = {}
  ): Promise<DealerCustomerListResponse> {
    const raw = await this.post<DealerCustomerListResponseJson>(
      DEALER_API_ENDPOINTS.CUSTOMERS_LIST,
      payload
    );
    return new DealerCustomerListResponse(raw);
  }

  /**
   * Search customers via POST /customers/search.
   */
  async searchCustomers(
    payload: SearchCustomersPayload
  ): Promise<DealerCustomerListResponse> {
    const raw = await this.post<DealerCustomerListResponseJson>(
      DEALER_API_ENDPOINTS.CUSTOMERS_SEARCH,
      payload
    );
    return new DealerCustomerListResponse(raw);
  }

  /**
   * Delete a customer via POST /customers/delete.
   */
  async deleteCustomer(
    customerId: number
  ): Promise<DealerCustomerDetailsResponse> {
    const raw = await this.post<DealerCustomerDetailsResponseJson>(
      DEALER_API_ENDPOINTS.CUSTOMERS_DELETE,
      { customerId }
    );
    return new DealerCustomerDetailsResponse(raw);
  }
}

export const dealerApi = new DealerApiService();
