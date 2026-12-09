import type { Route } from "./+types/login";
import { buildSeoMeta } from "~/lib/seo";
import { AuthShell } from "~/features/auth/AuthShell";
import { AuthOtpFlow } from "~/features/auth/AuthOtpFlow";
import {
  authOtpAction,
  guestOnlyLoader,
} from "~/features/auth/authRoute.server";

export function meta({ location }: Route.MetaArgs) {
  return buildSeoMeta({
    title: "Log in — Begin",
    description: "Log in to Begin with a 6-digit code sent to your email.",
    path: location.pathname,
  });
}

export async function loader({ request }: Route.LoaderArgs) {
  return guestOnlyLoader(request);
}

export async function action({ request }: Route.ActionArgs) {
  return authOtpAction(request, "LOGIN");
}

export default function LoginPage() {
  return (
    <AuthShell
      topPrompt="New to begin?"
      topActionLabel="Sign up"
      topActionTo="/signup"
    >
      <AuthOtpFlow
        purpose="LOGIN"
        heading="Welcome back"
        subtext="Enter your email for a sign-in code."
        submitLabel="Continue"
        loadingLabel="Sending code..."
      />
    </AuthShell>
  );
}
