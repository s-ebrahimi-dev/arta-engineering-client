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
function getFilenameFromContentDisposition(
  header: string | null,
): string | null {
  if (!header) return null;

  // Prefer RFC 5987 encoded filename.
  const encodedMatch = /filename\*\s*=\s*UTF-8''([^;]+)/i.exec(header);

  const encodedFilename = encodedMatch?.[1];

  if (encodedFilename) {
    const value = encodedFilename.trim().replace(/^"|"$/g, "");

    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }

  // Fallback to a regular filename.
  const quotedMatch = /filename\s*=\s*"([^"]+)"/i.exec(header);

  if (quotedMatch?.[1]) {
    return quotedMatch[1];
  }

  const plainMatch = /filename\s*=\s*([^;]+)/i.exec(header);

  return plainMatch?.[1]?.trim() ?? null;
}

export async function adminApiDownload(
  path: string,
  options: RequestInit = {},
): Promise<{ blob: Blob; filename: string | null }> {
  const headers = new Headers(options.headers);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  if (!response.ok) {
    const result: unknown = await response.json().catch(() => null);

    const errorResult = result as ApiErrorResponse | null;

    throw new AdminApiError(
      response.status,
      errorResult?.error?.code ?? "REQUEST_FAILED",
      errorResult?.error?.message ?? "An unexpected error occurred.",
    );
  }

  return {
    blob: await response.blob(),
    filename: getFilenameFromContentDisposition(
      response.headers.get("Content-Disposition"),
    ),
  };
}
