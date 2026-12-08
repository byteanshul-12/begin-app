import type {
  AuthApiResponse,
  AuthMeResponse,
  AuthUser,
  PullUpAChairInput,
  PullUpAChairResponse,
  SendOtpInput,
  VerifyOtpInput,
  VerifyOtpResponse,
} from "@shared";

const API_BASE_URL =
  process.env.BEGIN_API_URL?.replace(/\/$/, "") || "http://localhost:8000";

export interface ServerFetchResult<T> {
  data: T;
  setCookieHeaders: string[];
  status: number;
}

function extractSetCookies(headers: Headers): string[] {
  if (typeof headers.getSetCookie === "function") {
    return headers.getSetCookie();
  }
  const single = headers.get("set-cookie");
  return single ? [single] : [];
}

export function appendSetCookies(
  target: Headers,
  setCookieHeaders: string[],
): Headers {
  for (const cookie of setCookieHeaders) {
    target.append("Set-Cookie", cookie);
  }
  return target;
}

/**
 * Fetch wrapper for React Router loaders and actions targeting /api/v1/*.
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

  const setCookieHeaders = extractSetCookies(response.headers);
  const data = (await response.json()) as T;
  return {
    data,
    setCookieHeaders,
    status: response.status,
  };
}

/**
 * Fetch wrapper for React Router loaders and actions targeting /api/auth/*.
 * Proxies auth calls server-side so the browser stays same-origin (no CORS)
 * and forwards Cookie / Set-Cookie headers cleanly.
 */
export async function apiAuthFetch<T>(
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

  try {
    const response = await fetch(`${API_BASE_URL}/api/auth${path}`, {
      ...init,
      headers,
      redirect: "manual",
    });

    const setCookieHeaders = extractSetCookies(response.headers);
    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? ((await response.json()) as T)
      : ({ success: response.status < 400, message: "" } as T);

    return {
      data,
      setCookieHeaders,
      status: response.status,
    };
  } catch {
    return {
      data: {
        success: false,
        message: "Could not reach the authentication server. Please try again.",
      } as T,
      setCookieHeaders: [],
      status: 503,
    };
  }
}

export async function getCurrentUser(request: Request): Promise<{
  user: AuthUser | null;
  setCookieHeaders: string[];
}> {
  try {
    const result = await apiAuthFetch<AuthMeResponse>(request, "/me", {
      method: "GET",
    });

    if (result.status === 200 && result.data.success && result.data.user) {
      return {
        user: result.data.user,
        setCookieHeaders: result.setCookieHeaders,
      };
    }

    return {
      user: null,
      setCookieHeaders: result.setCookieHeaders,
    };
  } catch {
    return { user: null, setCookieHeaders: [] };
  }
}

export async function sendOtp(
  request: Request,
  input: SendOtpInput,
): Promise<ServerFetchResult<AuthApiResponse>> {
  return apiAuthFetch<AuthApiResponse>(request, "/send-otp", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function verifyOtp(
  request: Request,
  input: VerifyOtpInput,
): Promise<ServerFetchResult<VerifyOtpResponse>> {
  return apiAuthFetch<VerifyOtpResponse>(request, "/verify-otp", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function logoutAuth(
  request: Request,
): Promise<ServerFetchResult<AuthApiResponse>> {
  return apiAuthFetch<AuthApiResponse>(request, "/logout", {
    method: "POST",
  });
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
