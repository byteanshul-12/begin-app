import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/inter";
import bricolageWoff2 from "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2?url";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  {
    rel: "preload",
    href: bricolageWoff2,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FFFFFF" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let status = 500;
  let title = "Something went wrong";
  let description = "An unexpected error occurred.";

  if (isRouteErrorResponse(error)) {
    status = error.status;
    title = status === 404 ? "Page not found" : `Error ${status}`;
    description =
      status === 404
        ? "The page you are looking for is not here."
        : error.statusText || description;
  }

  return (
    <main className="min-h-[100svh] bg-white flex flex-col items-center justify-center px-6 text-center">
      <p className="text-[14px] font-medium text-secondary">{status}</p>
      <h1 className="type-section text-ink mt-2">{title}</h1>
      <p className="type-lead mt-3 max-w-[440px]">{description}</p>
      <a
        href="/"
        className="mt-6 inline-flex items-center justify-center h-11 px-5 rounded-[8px] bg-ink text-white text-[14px] font-medium hover:bg-secondary transition-colors duration-[200ms]"
      >
        Back to Begin
      </a>
    </main>
  );
}
