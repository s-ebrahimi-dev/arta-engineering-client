import { Link, useParams } from "react-router";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { useTranslation } from "react-i18next";
import { getAssetUrl } from "../utils/asset-url";
import { featuredProjects } from "../features/projects/data/featured-projects";
import PageMetadata from "../components/seo/PageMetadata";
export default function ProjectDetailPage() {
  const { locale, slug } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const project = featuredProjects.find((item) => item.slug === slug);

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  // Handle unavailable projects
  if (!project) {
    return (
      <main
        className="
        flex min-h-[60vh]
        flex-col items-center
        justify-center gap-5
        px-6 text-center
        bg-brand-off-white
      "
      >
        <h1 className="text-3xl font-bold text-brand-navy">404</h1>

        <p className="text-brand-graphite">{t("projectDetail.notFound")}</p>

        <Link
          to={`/${currentLocale}/projects`}
          className="
            text-sm font-semibold
            text-brand-blue underline
          "
        >
          {t("projectDetail.backToProjects")}
        </Link>
      </main>
    );
  }
  const projectTitle = t(project.titleKey);
  const industryLabel = t(project.industryKey);
  const projectOverview = t(project.overviewKey);

  const seoTitle =
    currentLocale === "en"
      ? `${projectTitle} | ${industryLabel} | Arta Engineering`
      : `${projectTitle} | ${industryLabel} | آرتا انجینیرینگ`;

  const seoDescription =
    currentLocale === "en"
      ? `${projectOverview} Explore the project scope, engineering challenges, proposed solutions and equipment involved in this illustrative industrial case study.`
      : `${projectOverview} با دامنه پروژه، چالش‌های مهندسی، راهکارهای پیشنهادی و تجهیزات به‌کاررفته در این نمونه پروژه مفهومی آشنا شوید.`;
  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={seoDescription}
        locale={currentLocale}
      />
      <main
        className="
      bg-brand-off-white
      py-12 sm:py-16 lg:py-20
    "
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          {/* Back To Projects */}
          <Link
            to={`/${currentLocale}/projects`}
            className="
            inline-flex items-center gap-2
            text-sm font-semibold
            text-brand-blue
            transition-colors
            hover:text-brand-copper
          "
          >
            <DirectionArrow size={17} aria-hidden="true" />

            <span>{t("projectDetail.backToProjects")}</span>
          </Link>

          {/* Concept Notice */}
          <div
            className="
          mt-7
          rounded-lg
          border border-brand-copper/30
          bg-brand-copper/10
          px-5 py-4
        "
          >
            <p
              className="
            text-sm leading-7
            font-medium
            text-brand-navy
          "
            >
              {t("projectDetail.conceptNotice")}
            </p>
          </div>

          {/* Project Overview Hero */}
          <section
            className="
          mt-10 grid grid-cols-1
          items-center gap-10
          lg:grid-cols-2 lg:gap-16
        "
          >
            {/* Project Information */}
            <div>
              <p
                className="
              text-xs font-semibold
              tracking-widest
              text-brand-copper
              sm:text-sm
            "
              >
                {t("projectDetail.eyebrow")}
              </p>

              {/* Industry */}
              <div className="mt-5">
                <p
                  className="
                text-xs font-medium
                text-brand-graphite
              "
                >
                  {t("projectDetail.industry")}
                </p>

                <p
                  className="
                mt-2 text-sm font-semibold
                text-brand-blue
              "
                >
                  {industryLabel}
                </p>
              </div>

              {/* Project Title */}
              <h1
                className="
              mt-6
              text-3xl font-bold leading-[1.5]
              text-brand-navy
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
              >
               {projectTitle}
              </h1>

              {/* Project Overview */}
              <h2
                className="
              mt-9 text-xl font-bold
              text-brand-navy
            "
              >
                {t("projectDetail.overview")}
              </h2>

              <p
                className="
              mt-4 max-w-2xl
              text-base leading-8
              text-brand-graphite
            "
              >
                {projectOverview}
              </p>
            </div>

            {/* Main Project Image */}
            <div
              className="
            relative overflow-hidden
            rounded-2xl
            border border-brand-light-gray
            bg-white
            shadow-sm
          "
            >
              <img
                src={getAssetUrl(project.coverImage)}
                alt={t(project.coverAltKey)}
                fetchPriority="high"
                className="
                aspect-[16/11]
                w-full
                object-cover
              "
              />
            </div>
          </section>

          {/* Project Scope, Challenges and Solution */}
          <section className="mt-20">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* Scope */}
              <article
                className="
              rounded-2xl
              border border-brand-light-gray
              bg-white
              p-6 sm:p-7
            "
              >
                <h2
                  className="
                text-xl font-bold
                text-brand-navy
              "
                >
                  {t("projectDetail.scope")}
                </h2>

                <p
                  className="
                mt-5 text-sm leading-8
                text-brand-graphite
              "
                >
                  {t(project.scopeKey)}
                </p>
              </article>

              {/* Challenges */}
              <article
                className="
              rounded-2xl
              border border-brand-light-gray
              bg-white
              p-6 sm:p-7
            "
              >
                <h2
                  className="
                text-xl font-bold
                text-brand-navy
              "
                >
                  {t("projectDetail.challenges")}
                </h2>

                <p
                  className="
                mt-5 text-sm leading-8
                text-brand-graphite
              "
                >
                  {t(project.challengesKey)}
                </p>
              </article>

              {/* Proposed Solution */}
              <article
                className="
              rounded-2xl
              border border-brand-light-gray
              bg-white
              p-6 sm:p-7
            "
              >
                <h2
                  className="
                text-xl font-bold
                text-brand-navy
              "
                >
                  {t("projectDetail.proposedSolution")}
                </h2>

                <p
                  className="
                mt-5 text-sm leading-8
                text-brand-graphite
              "
                >
                  {t(project.solutionKey)}
                </p>
              </article>
            </div>
          </section>

          {/* Equipment Involved */}
          <section className="mt-20">
            <h2
              className="
            text-2xl font-bold
            text-brand-navy
          "
            >
              {t("projectDetail.equipmentInvolved")}
            </h2>

            <div
              className="
            mt-7 flex flex-wrap
            gap-3
          "
            >
              {project.equipmentKeys.map((key) => (
                <span
                  key={key}
                  className="
                  rounded-lg
                  border border-brand-light-gray
                  bg-white
                  px-4 py-3
                  text-sm font-medium
                  text-brand-graphite
                "
                >
                  {t(key)}
                </span>
              ))}
            </div>
          </section>

          {/* Project Gallery */}
          <section className="mt-20">
            <h2
              className="
            text-2xl font-bold
            text-brand-navy
          "
            >
              {t("projectDetail.gallery")}
            </h2>

            <div
              className="
            mt-7 grid grid-cols-1
            gap-6 sm:grid-cols-2
          "
            >
              {project.gallery.map((image) => (
                <div
                  key={image.src}
                  className="
                  overflow-hidden
                  rounded-2xl
                  border border-brand-light-gray
                  bg-white
                "
                >
                  <img
                    src={getAssetUrl(image.src)}
                    alt={t(image.altKey)}
                    loading="lazy"
                    decoding="async"
                    className="
                    aspect-[16/10]
                    w-full
                    object-cover
                    transition-transform
                    duration-500
                    hover:scale-105
                    motion-reduce:transition-none
                  "
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Related Services */}
          <section
            className="
          mt-20
          border-t border-brand-light-gray
          pt-10
        "
          >
            <h2
              className="
            text-2xl font-bold
            text-brand-navy
          "
            >
              {t("projectDetail.relatedServices")}
            </h2>

            <div
              className="
            mt-6 flex flex-wrap gap-3
          "
            >
              {project.relatedServiceKeys.map((key) => (
                <Link
                  key={key}
                  to={`/${currentLocale}/services`}
                  className="
                  inline-flex items-center gap-2
                  rounded-lg
                  border border-brand-light-gray
                  bg-white
                  px-4 py-3
                  text-sm font-medium
                  text-brand-blue
                  transition-colors
                  hover:border-brand-copper
                  hover:text-brand-copper
                "
                >
                  <span>{t(key)}</span>

                  <DirectionArrow size={15} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
