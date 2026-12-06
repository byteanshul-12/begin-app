export async function apiClientFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has("content-type") && init.body) {
    headers.set("content-type", "application/json");
  }

  const response = await fetch(`/api/v1${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  if (!response.ok) {
    const fallback = await response.json().catch(() => ({
      success: false,
      message: `Request failed with status ${response.status}`,
    }));
    throw new Error(fallback.message || "Request failed");
  }

  return (await response.json()) as T;
}
