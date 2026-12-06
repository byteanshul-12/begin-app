import { DEFAULT_SITE_URL } from "~/lib/seo";
import type { Route } from "./+types/robots[.]txt";

export async function loader({ request }: Route.LoaderArgs) {
  const origin = new URL(request.url).origin || DEFAULT_SITE_URL;
  const content = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
