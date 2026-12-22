import { FileDown } from "lucide-react";
import { getAssetUrl } from "../../utils/asset-url";
interface ProductCatalogDownloadProps {
  title: string;
  fileName: string;
  href: string;
}

export default function ProductCatalogDownload({
  title,
  fileName,
  href,
}: ProductCatalogDownloadProps) {
  return (
    <section
      aria-labelledby="product-catalog-title"
      className="
    border-t border-brand-light-gray
    pt-10 sm:pt-12
  "
    >
      <div
        className="
        flex flex-col gap-5
        rounded-2xl
        border border-brand-light-gray
        bg-white
        p-6
        sm:flex-row
        sm:items-center
        sm:justify-between
      "
      >
        <div className="flex items-center gap-4">
          <span
            className="
            grid size-12 shrink-0
            place-items-center
            rounded-xl
            bg-brand-copper/10
            text-brand-copper
          "
          >
            <FileDown size={23} aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <h2
              id="product-catalog-title"
              className="
              text-lg font-bold
              text-brand-navy
            "
            >
              {title}
            </h2>

            <p
              dir="ltr"
              className="
    mt-1 text-xs
    text-brand-graphite
    [overflow-wrap:anywhere]
  "
            >
              {fileName}
            </p>
          </div>
        </div>

        <a
          href={getAssetUrl(href)}
          download={fileName}
          className="
            inline-flex min-h-11
            items-center justify-center
            gap-2 rounded-lg
            bg-brand-navy
            px-5 py-3
            text-sm font-semibold
            text-white
            transition-colors
            hover:bg-brand-blue
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-brand-copper
          "
        >
          <FileDown size={17} aria-hidden="true" />
          {title}
        </a>
      </div>
    </section>
  );
}
