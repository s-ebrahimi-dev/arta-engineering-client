interface QuoteHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function QuoteHero({
  eyebrow,
  title,
  description,
}: QuoteHeroProps) {
  return (
   <section
  aria-labelledby="quote-hero-title"
  className="
    border-b border-brand-light-gray
    bg-brand-navy
    pt-24 pb-16
    sm:pt-28 sm:pb-20
    lg:pt-34 lg:pb-24
  "
>
      <div
        className="
          mx-auto max-w-7xl
          px-6 sm:px-8
        "
      >
        <div className="max-w-3xl">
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

          <h1
            id="quote-hero-title"
            className="
              mt-5
              text-3xl font-bold
              leading-[1.5]
              text-white
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {title}
          </h1>

          <p
            className="
              mt-6 max-w-2xl
              text-sm leading-8
              text-white/75
              sm:text-base
            "
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
