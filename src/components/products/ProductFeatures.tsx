import { Check } from "lucide-react";

interface ProductFeaturesProps {
  title: string;
  features: string[];
}

export default function ProductFeatures({
  title,
  features,
}: ProductFeaturesProps) {
  return (
    <section
      aria-label={title}
      className="
        border-t border-brand-light-gray
        pt-10 sm:pt-12
      "
    >
      <h2
        className="
        text-2xl font-bold
        text-brand-navy
        sm:text-3xl
      "
      >
        {title}
      </h2>

      <ul
        className="
        mt-7 grid grid-cols-1
        gap-5 md:grid-cols-2
      "
      >
        {features.map((feature, index) => (
          <li
            key={index}
            className="
              flex items-start gap-3
              rounded-xl
              border border-brand-light-gray
              bg-white
              p-5
            "
          >
            <span
              className="
              mt-0.5 grid size-8
              shrink-0 place-items-center
              rounded-full
              bg-brand-copper/10
              text-brand-copper
            "
            >
              <Check size={17} aria-hidden="true" />
            </span>

            <span
              className="
              text-sm leading-7
              text-brand-graphite
            "
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
