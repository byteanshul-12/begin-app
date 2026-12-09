import type { Route } from "./+types/signup";
import { buildSeoMeta } from "~/lib/seo";
import { AuthShell } from "~/features/auth/AuthShell";
import { AuthOtpFlow } from "~/features/auth/AuthOtpFlow";
import {
  authOtpAction,
  guestOnlyLoader,
} from "~/features/auth/authRoute.server";

export function meta({ location }: Route.MetaArgs) {
  return buildSeoMeta({
    title: "Sign up — Begin",
    description: "Join your campus on Begin. Make a page and find your people.",
    path: location.pathname,
  });
}

export async function loader({ request }: Route.LoaderArgs) {
  return guestOnlyLoader(request);
}

export async function action({ request }: Route.ActionArgs) {
  return authOtpAction(request, "SIGNUP");
}

export default function SignupPage() {
  return (
    <AuthShell
      topPrompt="Already on begin?"
      topActionLabel="Log in"
      topActionTo="/login"
    >
      <AuthOtpFlow
        purpose="SIGNUP"
        heading="Join your campus"
        subtext="Make a page. Find your people."
        submitLabel="Create account"
        loadingLabel="Sending code..."
      />
    </AuthShell>
  );
}
