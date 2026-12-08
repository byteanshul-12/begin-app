import { Form, Link } from "react-router";
import type { Route } from "./+types/dashboard";
import markUrl from "~/assets/logo/mark.svg";
import { Badge, Button } from "~/components/ui";
import { buildSeoMeta } from "~/lib/seo";
import { requireAuthLoader } from "~/features/auth/authRoute.server";

export function meta({ location }: Route.MetaArgs) {
  return buildSeoMeta({
    title: "Dashboard — Begin",
    path: location.pathname,
    noIndex: true,
  });
}

export async function loader({ request }: Route.LoaderArgs) {
  return requireAuthLoader(request);
}

export default function DashboardPage({ loaderData }: Route.ComponentProps) {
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
          <Badge variant="outline">Placeholder dashboard</Badge>
          <h1 className="type-section text-[32px] leading-[38px] text-ink mt-3">
            You are signed in
          </h1>
          <p className="mt-2 text-[15px] text-secondary">
            Signed in as <span className="font-medium text-ink">{user.email}</span>
          </p>

          <div className="mt-6 pt-5 border-t border-line space-y-2 text-[14px] text-secondary">
            <div>
              Email verified:{" "}
              <span className="font-medium text-ink">
                {user.isEmailVerified ? "Yes" : "No"}
              </span>
            </div>
            <div>
              Onboarding complete:{" "}
              <span className="font-medium text-ink">
                {user.isOnboarded ? "Yes" : "No"}
              </span>
            </div>
          </div>

          {!user.isOnboarded ? (
            <div className="mt-6">
              <Link to="/onboarding/role">
                <Button variant="primary" size="md">
                  Continue onboarding
                </Button>
              </Link>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
