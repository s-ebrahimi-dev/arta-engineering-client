import { getAssetUrl } from "../../utils/asset-url";
interface ProductOverviewProps {
  eyebrow: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

export default function ProductOverview({
  eyebrow,
  title,
  category,
  description,
  image,
  imageAlt,
}: ProductOverviewProps) {
  return (
    <section
      aria-labelledby="product-title"
      className="
        grid grid-cols-1
        items-center gap-10
        lg:grid-cols-2
        lg:gap-16
      "
    >
      {/* Product Image */}
      <div
        className="
        overflow-hidden
        rounded-2xl
        border border-brand-light-gray
        bg-white
        shadow-sm
      "
      >
        <img
          src={getAssetUrl(image)}
          alt={imageAlt}
          fetchPriority="high"
          className="
            aspect-[4/3]
            w-full
            bg-white
            object-contain
            p-6 sm:p-10
          "
        />
      </div>

      {/* Product Information */}
      <div>
        {/* Eyebrow */}
        <p
          className="
          text-xs font-semibold
          tracking-widest
          text-brand-copper
          sm:text-sm
        "
        >
          {eyebrow}
        </p>

        {/* Category */}
        <span
          className="
          mt-6
          inline-flex
          rounded-full
          bg-brand-copper/10
          px-4 py-2
          text-xs font-semibold
          text-brand-copper
        "
        >
          {category}
        </span>

        {/* Product Title */}
        <h1
          id="product-title"
          className="
            mt-5
            text-3xl font-bold
            leading-[1.5]
            text-brand-navy
            sm:text-4xl
            sm:leading-[1.4]
          "
        >
          {title}
        </h1>

        {/* Product Description */}
        <p
          className="
          mt-6
          max-w-2xl
          text-base leading-8
          text-brand-graphite
          sm:text-lg sm:leading-9
        "
        >
          {description}
        </p>
      </div>
    </section>
  );
}
