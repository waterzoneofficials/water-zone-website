/**
 * Request body sent to the Dealer login endpoint.
 */
export interface DealerLoginRequestPayload {
  email: string;
  password: string;
}

/**
 * Raw nested `data` payload returned by the Dealer login API.
 */
export interface DealerLoginDataJson {
  userId?: number;
  token?: string;
}

/**
 * Raw JSON envelope returned by `POST /api/users/dealer/login`.
 */
export interface DealerLoginResponseJson {
  success?: boolean;
  statusCode?: number;
  message?: string;
  data?: DealerLoginDataJson | null;
}

/**
 * Strongly typed model for authenticated dealer session credentials.
 */
export class DealerLoginData {
  userId: number;
  token: string;

  constructor(data?: DealerLoginDataJson | null) {
    this.userId = typeof data?.userId === "number" ? data.userId : 0;
    this.token = typeof data?.token === "string" ? data.token : "";
  }

  toJSON(): { userId: number; token: string } {
    return {
      userId: this.userId,
      token: this.token,
    };
  }
}

/**
 * Response model constructed from the Dealer login API JSON envelope.
 */
export class DealerLoginResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: DealerLoginData;

  constructor(response?: DealerLoginResponseJson | null) {
    this.success = Boolean(response?.success);
    this.statusCode =
      typeof response?.statusCode === "number" ? response.statusCode : 0;
    this.message =
      typeof response?.message === "string" ? response.message : "";
    this.data = new DealerLoginData(response?.data);
  }

  /**
   * True when the login succeeded and returned a non-empty auth token.
   */
  get isAuthenticated(): boolean {
    return this.success && Boolean(this.data.token);
  }

  toJSON(): {
    success: boolean;
    statusCode: number;
    message: string;
    data: { userId: number; token: string };
  } {
    return {
      success: this.success,
      statusCode: this.statusCode,
      message: this.message,
      data: this.data.toJSON(),
    };
  }
}

/**
 * Normalized API error thrown by the global Dealer API service.
 */
export class DealerApiError extends Error {
  statusCode: number;
  details?: unknown;

  constructor(statusCode: number, message: string, details?: unknown) {
    super(message);
    this.name = "DealerApiError";
    this.statusCode = statusCode;
    this.details = details;
  }
}
