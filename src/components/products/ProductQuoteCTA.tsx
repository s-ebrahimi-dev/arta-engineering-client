import { Link } from "react-router";

import { ArrowLeft, ArrowRight } from "lucide-react";

interface ProductQuoteCTAProps {
  title: string;
  href: string;
  locale: "fa" | "en";
}

export default function ProductQuoteCTA({
  title,
  href,
  locale,
}: ProductQuoteCTAProps) {
  const DirectionArrow = locale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="product-quote-cta-title"
      className="
    relative isolate
    overflow-hidden
    rounded-2xl
    bg-brand-navy
    px-6 py-10
    sm:px-10 sm:py-12
  "
    >
      <div
        className="
        relative z-10
        flex flex-col
        gap-6
        sm:flex-row
        sm:items-center
        sm:justify-between
      "
      >
        <h2
          id="product-quote-cta-title"
          className="
          max-w-2xl
          text-xl font-bold
          leading-9 text-white
          sm:text-2xl
        "
        >
          {title}
        </h2>

        <Link
          to={href}
          className="
            inline-flex min-h-12
            shrink-0 items-center
            justify-center gap-3
            rounded-lg
            bg-brand-copper
            px-6 py-3
            text-sm font-semibold
            text-white
            transition-colors duration-300
            hover:bg-white
            hover:text-brand-navy
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-brand-copper
          "
        >
          <span>{title}</span>

          <DirectionArrow size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
