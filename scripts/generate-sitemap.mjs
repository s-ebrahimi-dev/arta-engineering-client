import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const providedSiteUrl = process.env.SITE_URL?.trim();

if (!providedSiteUrl) {
  throw new Error("SITE_URL environment variable is required.");
}

const parsedSiteUrl = new URL(providedSiteUrl);

if (
  parsedSiteUrl.protocol !== "https:" ||
  parsedSiteUrl.pathname !== "/" ||
  parsedSiteUrl.search ||
  parsedSiteUrl.hash
) {
  throw new Error(
    "SITE_URL must be an HTTPS origin without a path, query or hash.",
  );
}

const siteUrl = parsedSiteUrl.origin;

// Public routes shared by Persian and English versions.
const routes = [
  "",
  "/about",
  "/industries",
  "/products",

  // Product Details
  "/products/industrial-centrifugal-pump",
  "/products/industrial-gate-valve",
  "/products/pressure-transmitter",
  "/products/electromagnetic-flow-meter",
  "/products/industrial-electric-motor",
  "/products/industrial-temperature-sensor",

  // Projects
  "/projects",

  // Project Details
  "/projects/industrial-water-system",
  "/projects/flow-control-equipment-supply",
  "/projects/industrial-instrumentation-package",

  "/services",
  "/contact",
  "/request-quote",
];

const escapeXml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

// Generate Persian and English URL pairs.
const languagePairs = routes.map((route) => ({
  fa: `${siteUrl}/fa${route}`,
  en: `${siteUrl}/en${route}`,
}));

// Generate sitemap entries with language alternates.
const entries = languagePairs.flatMap(({ fa, en }) => {
  const alternates = `
    <xhtml:link
      rel="alternate"
      hreflang="fa"
      href="${escapeXml(fa)}"
    />
    <xhtml:link
      rel="alternate"
      hreflang="en"
      href="${escapeXml(en)}"
    />
    <xhtml:link
      rel="alternate"
      hreflang="x-default"
      href="${escapeXml(fa)}"
    />
  `;

  return [fa, en].map(
    (url) => `
  <url>
    <loc>${escapeXml(url)}</loc>
    ${alternates}
  </url>`,
  );
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${entries.join("\n")}
</urlset>
`;

const outputPath = new URL("../public/sitemap.xml", import.meta.url);

await writeFile(outputPath, sitemap, "utf8");
const robotsContent = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

const robotsPath = new URL("../public/robots.txt", import.meta.url);

await writeFile(robotsPath, robotsContent, "utf8");

console.log("robots.txt updated successfully.");
console.log(`Sitemap generated successfully with ${entries.length} URLs.`);

console.log(fileURLToPath(outputPath));
