import type { ReactNode } from "react";

import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from "react-router";
import { getAssetUrl } from "./utils/asset-url";
import "./i18n/config";
import "./index.css";

// Determine the locale from the requested URL.
export function loader({
  params,
}: {
  params: Record<string, string | undefined>;
}) {
  const locale = params.locale === "en" ? "en" : "fa";

  return {
    locale,
  };
}

export function Layout({ children }: { children: ReactNode }) {
  const loaderData = useRouteLoaderData<typeof loader>("root");

  const locale = loaderData?.locale ?? "fa";
  const direction = locale === "fa" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={direction}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* Favicon */}
        <link
          rel="icon"
          type="image/svg+xml"
          href={getAssetUrl("/favicon.svg")}
        />

        <link
          rel="icon"
          type="image/x-icon"
          href={getAssetUrl("/favicon.ico")}
        />

        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={getAssetUrl("/favicon-32.png")}
        />

        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href={getAssetUrl("/favicon-180.png")}
        />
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

export function HydrateFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-off-white">
      <p className="text-brand-graphite">در حال بارگذاری Arta Engineering...</p>
    </main>
  );
}

export default function Root() {
  return <Outlet />;
}
