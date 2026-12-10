import type { ReactNode } from "react";

import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import "./i18n/config";
import "./index.css";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Favicon */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />

        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32.png"
        />

        <link rel="apple-touch-icon" sizes="180x180" href="/favicon-180.png" />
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
    <main
      lang="fa"
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-brand-off-white"
    >
      <p className="text-brand-graphite">در حال بارگذاری Arta Engineering...</p>
    </main>
  );
}

export default function Root() {
  return <Outlet />;
}
