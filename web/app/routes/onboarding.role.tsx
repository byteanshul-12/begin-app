import { Form, Link } from "react-router";
import type { Route } from "./+types/onboarding.role";
import markUrl from "~/assets/logo/mark.svg";
import { Badge, Button } from "~/components/ui";
import { buildSeoMeta } from "~/lib/seo";
import { requireAuthLoader } from "~/features/auth/authRoute.server";

export function meta({ location }: Route.MetaArgs) {
  return buildSeoMeta({
    title: "Onboarding — Begin",
    path: location.pathname,
    noIndex: true,
  });
}

export async function loader({ request }: Route.LoaderArgs) {
  return requireAuthLoader(request);
}

export default function OnboardingRolePage({
  loaderData,
}: Route.ComponentProps) {
  const { user } = loaderData;

  return (
    <div className="min-h-[100svh] bg-white text-ink">
      <header className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2">
            <img
              src={markUrl}
              alt=""
              aria-hidden="true"
              className="w-[22px] h-[25px] object-contain"
            />
            <span className="font-display font-semibold text-[21px] leading-none tracking-[-0.03em] text-ink">
              begin
            </span>
          </Link>

          <Form method="post" action="/logout">
            <Button type="submit" variant="secondary" size="sm">
              Log out
            </Button>
          </Form>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 sm:px-8 py-12">
        <div className="max-w-[560px] rounded-[16px] border border-line bg-paper p-6 sm:p-8">
          <Badge variant="outline">Onboarding placeholder</Badge>
          <h1 className="type-section text-[32px] leading-[38px] text-ink mt-3">
            Pick your role
          </h1>
          <p className="mt-2 text-[15px] text-secondary">
            Signed in as <span className="font-medium text-ink">{user.email}</span>.
            The onboarding flow will be built here next.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/dashboard">
              <Button variant="primary" size="md">
                Go to dashboard
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
