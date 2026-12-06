import type {
  PullUpAChairInput,
  PullUpAChairResponse,
} from "@shared";

const API_BASE_URL =
  process.env.BEGIN_API_URL?.replace(/\/$/, "") || "http://localhost:3000";

export interface ServerFetchResult<T> {
  data: T;
  setCookieHeaders: string[];
  status: number;
}

/**
 * Fetch wrapper for React Router loaders and actions.
 * Forwards incoming Cookie header to the Express/Hono API and returns
 * any Set-Cookie headers so the route can forward them back to the browser.
 */
export async function apiServerFetch<T>(
  request: Request,
  path: string,
  init: RequestInit = {},
): Promise<ServerFetchResult<T>> {
  const headers = new Headers(init.headers);
  const incomingCookie = request.headers.get("cookie");
  if (incomingCookie) {
    headers.set("cookie", incomingCookie);
  }
  if (!headers.has("content-type") && init.body) {
    headers.set("content-type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}/api/v1${path}`, {
    ...init,
    headers,
  });

  const setCookieHeaders =
    typeof response.headers.getSetCookie === "function"
      ? response.headers.getSetCookie()
      : response.headers.get("set-cookie")
        ? [response.headers.get("set-cookie") as string]
        : [];

  const data = (await response.json()) as T;
  return {
    data,
    setCookieHeaders,
    status: response.status,
  };
}

/**
 * TODO(backend): Implement POST /api/v1/waitlist/chair (or /api/v1/auth/waitlist)
 * in the Express/Hono backend to persist college email + joining role
 * ({ email, role: "founder" | "builder" | "curious" }) and return
 * { success: true, message, email, role }.
 *
 * Until that endpoint exists in /src, this is mocked behind api.server.ts
 * so /src remains untouched.
 */
export async function submitPullUpAChair(
  _request: Request,
  input: PullUpAChairInput,
): Promise<ServerFetchResult<PullUpAChairResponse>> {
  return {
    status: 200,
    setCookieHeaders: [],
    data: {
      success: true,
      message: `Saved ${input.email} as ${input.role}. We will send your campus invite when your gate opens.`,
      email: input.email,
      role: input.role,
      mocked: true,
    },
  };
}
