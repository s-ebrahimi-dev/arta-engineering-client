<p align="center">
  <img
    src="./public/images/brand/arta-logo-dark.svg"
    alt="Arta Engineering logo"
    width="280"
  />
</p>

# Arta Engineering — Client Application

A bilingual corporate website concept for an industrial equipment supplier. The client application presents the company, industries, products, services, and project portfolio, and includes contact, quote-request, inquiry-tracking, and demo administration flows.

## Live Demo

- **GitHub Pages:** <https://s-ebrahimi-dev.github.io/arta-engineering-client/>
- **Alternate deployment (Gerdoo):** <https://arta-engineering-demo.gerdoo.app/>
- **GitHub repository:** <https://github.com/s-ebrahimi-dev/arta-engineering-client>
- **Related API repository:** <https://github.com/s-ebrahimi-dev/arta-engineering-server>

The public GitHub Pages deployment runs in **Demo mode**. It does not connect to a publicly hosted API.

## Features

- **Persian and English interfaces** with RTL and LTR layout support.
- **Company pages** for the company overview, industries served, services, and project portfolio.
- **Product catalogue** with product detail pages for industrial pumps, valves, instrumentation, flow meters, electric motors, and temperature sensors.
- **Product resources**, including downloadable catalogues and product specifications.
- **Contact inquiries** with an inquiry-tracking page.
- **Request-a-quote flow** for submitting product and project requirements.
- **Demo admin area** for reviewing contact inquiries and quote requests.
- **Responsive interface**, page metadata, and reusable UI components.
- **Separated data-access layer** with Demo and API data modes.

## Demo Admin Access

The public demo includes a demonstration admin account:

| Field | Value |
| --- | --- |
| Login page | <https://s-ebrahimi-dev.github.io/arta-engineering-client/admin/login> |
| Username | `admin@gmail.com` |
| Password | `adminpassword0123` |

> **Demo-only security notice:** These credentials are intentionally provided for portfolio evaluation. Demo authentication is client-side and is not suitable for production use. The demo session is stored in the browser's `sessionStorage` and expires after eight hours. Do not enter real, confidential, or personal information into the public demo.

## Technology Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Language | TypeScript |
| Routing | React Router 8 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Internationalization | i18next and react-i18next |
| Icons | Lucide React |
| Fonts | Inter and Vazirmatn (Fontsource variable fonts) |
| Demo persistence | IndexedDB for browser-local demo records; `sessionStorage` for the demo admin session |

## Application Architecture

This repository contains the **frontend/client** application. The data-access layer supports two runtime modes:

### Demo mode

Set `VITE_DATA_MODE=demo` to use browser-local demo data. Contact inquiries and quote requests created in the demo are stored in the visitor's browser rather than sent to a central database. Consequently, demo records are isolated per browser and device; submitting a form does not send an inquiry to the project owner.

### API mode

Set `VITE_DATA_MODE=api` and configure `VITE_API_BASE_URL` to connect the client to the separate Arta Engineering API. The API project is maintained in the [arta-engineering-server repository](https://github.com/s-ebrahimi-dev/arta-engineering-server).

The API server is intended for local development at this stage. The public GitHub Pages demo uses Demo mode and does not require the API server.

## Getting Started

### Requirements

- Node.js 24
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/s-ebrahimi-dev/arta-engineering-client.git
cd arta-engineering-client
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure the data mode

Create a `.env.local` file in the project root.

For a standalone local demo:

```env
VITE_DATA_MODE=demo
```

For local API integration:

```env
VITE_DATA_MODE=api
VITE_API_BASE_URL=http://127.0.0.1:4000
```

When using API mode, start and configure the backend separately by following the instructions in the [server repository](https://github.com/s-ebrahimi-dev/arta-engineering-server).

Keep `.env.local` and any credentials or secrets out of version control.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed by the development server.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the React Router development server. |
| `npm run typecheck` | Generates route types and runs the TypeScript project checks. |
| `npm run lint` | Runs ESLint. |
| `npm run build` | Builds the client and server bundles; the React Router configuration selects the deployment mode. |
| `npm run preview` | Serves the built client output locally. |
| `npm run sitemap:generate` | Generates `public/sitemap.xml` and updates `public/robots.txt`. Requires `SITE_URL` to be an HTTPS origin without a path, query, or hash. |

The sitemap generator currently creates root-based URLs. For a GitHub Pages **project site** deployed under a repository path, adjust the generator to include that base path before using its generated sitemap for that deployment.

## Build for GitHub Pages

The GitHub Pages build uses the repository base path and Demo mode. On PowerShell, run:

```powershell
$env:VITE_DATA_MODE = "demo"
$env:GITHUB_PAGES = "true"
npm run build
Remove-Item Env:VITE_DATA_MODE, Env:GITHUB_PAGES
```

To preview that build locally:

```powershell
$env:GITHUB_PAGES = "true"
npm run preview
```

Open the preview URL with the `/arta-engineering-client/` base path. Stop the preview server with `Ctrl + C`, then clear the variable:

```powershell
Remove-Item Env:GITHUB_PAGES
```

## Deployment

Deployment to GitHub Pages is automated through [GitHub Actions](.github/workflows/deploy.yml):

1. A push to the `main` branch, or a manual workflow run, starts the deployment workflow.
2. The workflow installs dependencies with `npm ci` and builds with `VITE_DATA_MODE=demo` and `GITHUB_PAGES=true`.
3. It prepares the SPA fallback (`404.html`) and `.nojekyll` file.
4. The generated `build/client` directory is uploaded and deployed to GitHub Pages.

The React Router configuration uses SPA mode for GitHub Pages. The existing prerender route list is retained for non-GitHub-Pages builds.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Pages deployment workflow
├── public/
│   ├── images/              # Site and product imagery
│   └── catalogs/            # Downloadable product catalogues
├── scripts/
│   └── generate-sitemap.mjs # Sitemap and robots.txt generator
└── src/
    ├── components/          # Shared and feature-specific UI components
    ├── features/            # Feature modules and data-access logic
    ├── layouts/             # Application layouts
    ├── pages/               # Route-level page components
    ├── routes/              # React Router route modules
    ├── utils/               # Shared utilities
    ├── root.tsx             # Application root
    └── routes.ts            # Route definitions
```

## Important Notes

- The public site is a portfolio/demo deployment, not a production service for processing real customer requests.
- Demo data is browser-local and is not shared across visitors, browsers, or devices.
- Demo login is not real server-side authentication. Do not reuse the demo credentials in any real environment.
- API mode requires the separately configured backend; no hosted API is attached to the GitHub Pages deployment.

---

Built as a frontend portfolio project using React, TypeScript, React Router, Vite, and Tailwind CSS.
