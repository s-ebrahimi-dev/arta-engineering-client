interface ProductTechnicalInfoProps {
  title: string;
  description: string;
}

export default function ProductTechnicalInfo({
  title,
  description,
}: ProductTechnicalInfoProps) {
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

      <p
        className="
        mt-6 max-w-4xl
        text-base leading-8
        text-brand-graphite
        sm:text-lg sm:leading-9
      "
      >
        {description}
      </p>
    </section>
  );
}
