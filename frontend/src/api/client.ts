export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function getCsrfToken(signal?: AbortSignal): Promise<string> {
  const response = await fetch("/api/security/csrf", {
    method: "GET",
    credentials: "include",
    cache: "no-store",
    headers: {
      Accept: "application/json",
    },
    signal,
  });

  if (!response.ok) {
    throw new ApiError(
      response.status,
      "Het CSRF-token kon niet worden opgehaald.",
    );
  }

  const data = await response.json();

  if (typeof data.token !== "string" || !data.token) {
    throw new ApiError(500, "Ongeldig CSRF-token ontvangen.");
  }

  return data.token;
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit,
): Promise<T> {
  const headers = new Headers(options.headers);
  const method = (options.method ?? "GET").toUpperCase();

  headers.set("Accept", "application/json");

  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (!["GET", "HEAD", "OPTIONS", "TRACE"].includes(method)) {
    const csrfToken = await getCsrfToken(options.signal ?? undefined);

    headers.set("X-CSRF-TOKEN", csrfToken);
  }

  const response = await fetch(endpoint, {
    ...options,
    credentials: "include",
    headers,
  });

  if (!response.ok) {
    let message = `Er is iets misgegaan (${response.status}).`;

    try {
      const data = await response.json();

      if (typeof data.message === "string") {
        message = data.message;
      } else if (typeof data.Message === "string") {
        message = data.Message;
      } else if (Array.isArray(data.Errors)) {
        message = data.Errors.join(", ");
      } else if (data.errors && typeof data.errors === "object") {
        message = Object.values(data.errors).flat().join(", ");
      }
    } catch {
      // Geen JSON-foutmelding beschikbaar.
    }

    throw new ApiError(response.status, message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function apiGet<T>(endpoint: string, signal?: AbortSignal): Promise<T> {
  return apiRequest<T>(endpoint, {
    method: "GET",
    signal,
  });
}

export function apiPost<T>(endpoint: string, body?: unknown): Promise<T> {
  return apiRequest<T>(endpoint, {
    method: "POST",
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
}

export function apiPut<T>(endpoint: string, body: unknown): Promise<T> {
  return apiRequest<T>(endpoint, {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export function apiDelete<T = void>(endpoint: string): Promise<T> {
  return apiRequest<T>(endpoint, {
    method: "DELETE",
  });
}
