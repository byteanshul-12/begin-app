import { data, redirect } from "react-router";
import { sendOtpSchema, verifyOtpSchema, type OtpPurpose } from "@shared";
import {
  appendSetCookies,
  getCurrentUser,
  sendOtp,
  verifyOtp,
} from "~/lib/api.server";

export async function guestOnlyLoader(request: Request) {
  const { user, setCookieHeaders } = await getCurrentUser(request);
  const headers = appendSetCookies(new Headers(), setCookieHeaders);

  if (user) {
    throw redirect(user.isOnboarded ? "/dashboard" : "/onboarding/role", {
      headers,
    });
  }

  return data(null, { headers });
}

export async function requireAuthLoader(request: Request) {
  const { user, setCookieHeaders } = await getCurrentUser(request);
  const headers = appendSetCookies(new Headers(), setCookieHeaders);

  if (!user) {
    throw redirect("/login", { headers });
  }

  return data({ user }, { headers });
}

export async function authOtpAction(
  request: Request,
  fallbackPurpose: OtpPurpose,
) {
  const formData = await request.formData();
  const intent = String(formData.get("intent") || "send-otp");
  const purpose = String(formData.get("purpose") || fallbackPurpose);

  if (intent === "send-otp") {
    const parsed = sendOtpSchema.safeParse({
      email: formData.get("email"),
      purpose,
    });

    if (!parsed.success) {
      return data(
        {
          intent: "send-otp" as const,
          success: false,
          message: parsed.error.issues[0]?.message || "Enter a valid email.",
        },
        { status: 400 },
      );
    }

    const result = await sendOtp(request, parsed.data);
    const headers = appendSetCookies(new Headers(), result.setCookieHeaders);
    return data(
      {
        intent: "send-otp" as const,
        ...result.data,
        email: parsed.data.email,
      },
      { status: result.status, headers },
    );
  }

  if (intent === "verify-otp") {
    const parsed = verifyOtpSchema.safeParse({
      email: formData.get("email"),
      otp: formData.get("otp"),
      purpose,
    });

    if (!parsed.success) {
      return data(
        {
          intent: "verify-otp" as const,
          success: false,
          message:
            parsed.error.issues[0]?.message || "Enter the 6-digit code.",
        },
        { status: 400 },
      );
    }

    const result = await verifyOtp(request, parsed.data);
    const headers = appendSetCookies(new Headers(), result.setCookieHeaders);

    if (result.status === 200 && result.data.success) {
      const target =
        result.data.nextStep === "/onboarding/role"
          ? "/onboarding/role"
          : "/dashboard";
      return redirect(target, { headers });
    }

    return data(
      {
        intent: "verify-otp" as const,
        ...result.data,
      },
      { status: result.status, headers },
    );
  }

  return data(
    { success: false, message: "Unsupported action." },
    { status: 400 },
  );
}
