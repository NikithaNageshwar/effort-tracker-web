import { API_BASE_URL } from "./config";
import { getSessionToken } from "./session";

// Mirrors the backend's ErrorResponse shape (com.efforttracker.api.common
// .exception.ErrorResponse) - message and fieldErrors come straight from
// there.
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly fieldErrors: string[] = [],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface ApiFetchOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  // Overrides the session cookie - only needed right after login, before
  // the cookie has been set yet.
  token?: string;
  cache?: RequestCache;
}

// Every call to the backend goes through this - never fetch(API_BASE_URL)
// directly elsewhere, or the error shape and auth header stop being
// consistent. Runs only on the server (Server Components/Actions); the
// browser never talks to the Spring Boot API directly.
export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const token = options.token ?? (await getSessionToken());

  const headers: Record<string, string> = { Accept: "application/json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: options.cache ?? "no-store",
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json") ? await response.json() : undefined;

  if (!response.ok) {
    const message =
      (data && typeof data.message === "string" && data.message) || "Something went wrong. Please try again.";
    const fieldErrors = (data && Array.isArray(data.fieldErrors) && data.fieldErrors) || [];
    throw new ApiError(response.status, message, fieldErrors);
  }

  return data as T;
}

export async function apiFetchBlob(
  path: string,
  options: Omit<ApiFetchOptions, "body"> = {},
): Promise<{ blob: Blob; filename: string }> {
  const token = options.token ?? (await getSessionToken());
  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? "GET",
    headers,
    cache: options.cache ?? "no-store",
  });

  if (!response.ok) {
    throw new ApiError(response.status, "Failed to download the file. Please try again.");
  }

  const disposition = response.headers.get("content-disposition") ?? "";
  const match = disposition.match(/filename="?([^";]+)"?/);
  const filename = match?.[1] ?? "download";

  return { blob: await response.blob(), filename };
}
