const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000"
).replace(/\/+$/, "");

interface ApiErrorResponse {
  error?: {
    code?: string;
    message?: string;
  };
}

export class AdminApiError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);

    this.name = "AdminApiError";

    this.status = status;
    this.code = code;
  }
}

export async function adminApiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  const result: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const errorResult = result as ApiErrorResponse | null;

    throw new AdminApiError(
      response.status,
      errorResult?.error?.code ?? "REQUEST_FAILED",
      errorResult?.error?.message ?? "An unexpected error occurred.",
    );
  }

  return result as T;
}
