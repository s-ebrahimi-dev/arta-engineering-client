interface Specification {
  label: string;
  value: string;
}

interface ProductSpecificationsProps {
  title: string;
  parameterLabel: string;
  valueLabel: string;
  specifications: Specification[];
  valueAlignment: "left" | "right";
}

export default function ProductSpecifications({
  title,
  parameterLabel,
  valueLabel,
  specifications,
  valueAlignment,
}: ProductSpecificationsProps) {
  if (specifications.length === 0) {
    return null;
  }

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

      <div
        className="
    mt-7
    overflow-hidden
    rounded-xl
    border border-brand-light-gray
    bg-white
  "
      >
        {/* Horizontal Scroll Container */}
        <div
          className="
      overflow-x-auto
      overscroll-x-contain
    "
        >
          <table
            className="
          w-full min-w-[320px]
          border-collapse
          text-start
        "
          >
            <thead>
              <tr className="bg-brand-navy text-white">
                <th
                  className="
                px-5 py-4
                text-start text-sm font-semibold
              "
                >
                  {parameterLabel}
                </th>

                <th
                  className="
                px-5 py-4
                text-start text-sm font-semibold
              "
                >
                  {valueLabel}
                </th>
              </tr>
            </thead>

            <tbody>
              {specifications.map((specification, index) => (
                <tr
                  key={`${specification.label}-${index}`}
                  className="
                  border-t border-brand-light-gray
                  even:bg-brand-off-white
                "
                >
                  <td
                    className="
                  px-5 py-4
                  text-sm font-medium
                  text-brand-navy
                "
                  >
                    {specification.label}
                  </td>

                  <td
                    className={`
    px-5 py-4
    text-sm text-brand-graphite
    ${valueAlignment === "right" ? "text-right" : "text-left"}
    [direction:ltr]
  `}
                  >
                    {specification.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
