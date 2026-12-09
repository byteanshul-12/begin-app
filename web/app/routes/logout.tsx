import { redirect } from "react-router";
import type { Route } from "./+types/logout";
import { appendSetCookies, logoutAuth } from "~/lib/api.server";

export async function loader() {
  return redirect("/");
}

export async function action({ request }: Route.ActionArgs) {
  const result = await logoutAuth(request);
  const headers = appendSetCookies(new Headers(), result.setCookieHeaders);
  return redirect("/login", { headers });
}
