import { getAssetUrl } from "../../utils/asset-url";
interface PageMetadataProps {
  title: string;
  description: string;
  locale: "fa" | "en";
}

const OG_IMAGE_PATH = getAssetUrl("/images/brand/arta-engineering-og.webp");

export default function PageMetadata({
  title,
  description,
  locale,
}: PageMetadataProps) {
  const openGraphLocale = locale === "fa" ? "fa_IR" : "en_US";

  const imageAlt =
    locale === "fa"
      ? "آرتا انجینیرینگ؛ تأمین تجهیزات صنعتی و ارائه راهکارهای مهندسی"
      : "Arta Engineering - Industrial Equipment and Engineering Solutions";

  return (
    <>
      <title>{title}</title>

      <meta name="description" content={description} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="ARTA ENGINEERING" />
      <meta property="og:locale" content={openGraphLocale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={OG_IMAGE_PATH} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE_PATH} />
      <meta name="twitter:image:alt" content={imageAlt} />
    </>
  );
}
