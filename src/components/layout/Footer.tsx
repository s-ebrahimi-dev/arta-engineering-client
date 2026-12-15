import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";

import { mainNavigation } from "./navigation";

const serviceKeys = [
  "equipmentSupply",
  "instrumentation",
  "engineering",
  "procurement",
  "projectSupport",
] as const;

export default function Footer() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-white/10
  bg-[#0B1D2E] text-brand-off-white"
    >
      {/* Footer Main Content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 xl:grid-cols-4">
        {/* Brand Information */}
        <div>
          <Link
            to={`/${currentLocale}`}
            className="inline-block text-xl font-bold tracking-wider text-white"
          >
            {t("brand.name")}
          </Link>

          <p className="mt-5 text-sm leading-7 text-slate-300">
            {t("footer.description")}
          </p>

          <p className="mt-4 text-sm font-medium text-brand-copper">
            {t("brand.tagline")}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="mb-5 text-base font-semibold text-white">
            {t("footer.quickLinks")}
          </h2>

          <ul className="space-y-3">
            {mainNavigation.map((item) => (
              <li key={item.path}>
                <Link
                  to={`/${currentLocale}/${item.path}`}
                  className="
  rounded-sm
  text-sm text-slate-300
  transition-colors
  hover:text-brand-copper
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-brand-copper
"
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="mb-5 text-base font-semibold text-white">
            {t("footer.services")}
          </h2>

          <ul className="space-y-3">
            {serviceKeys.map((key) => (
              <li key={key}>
                <Link
                  to={`/${currentLocale}/services`}
                  className="
  rounded-sm
  text-sm text-slate-300
  transition-colors
  hover:text-brand-copper
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-brand-copper
"
                >
                  {t(`servicesList.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h2 className="mb-5 text-base font-semibold text-white">
            {t("footer.contact")}
          </h2>

          <div className="space-y-4 text-sm">
            <div>
              <p className="mb-1 font-medium text-brand-copper">
                {t("footer.email")}
              </p>

              <a
                href="mailto:info@arta-engineering.example"
                dir="ltr"
                className="
  rounded-sm
  text-slate-300
  transition-colors
  hover:text-white
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-brand-copper
"
              >
                info@arta-engineering.example
              </a>
            </div>

            <div>
              <p className="mb-1 font-medium text-brand-copper">
                {t("footer.phone")}
              </p>

              <a
                href="tel:+982100000000"
                dir="ltr"
                className="
  rounded-sm
  text-slate-300
  transition-colors
  hover:text-white
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-brand-copper
"
              >
                +98 21 0000 0000
              </a>
            </div>

            <p className="text-xs leading-6 text-slate-400">
              {t("footer.demoNotice")}
            </p>

            <div className="flex flex-wrap gap-3 border-t border-slate-600 pt-4">
              <span className="text-xs text-slate-400">LinkedIn</span>

              <span className="text-xs text-slate-400">Instagram</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-slate-600">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <p dir="auto" className="text-center text-xs text-slate-400">
            {t("footer.copyright", {
              year: currentYear,
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
