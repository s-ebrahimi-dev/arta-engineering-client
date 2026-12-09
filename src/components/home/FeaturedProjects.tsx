import { Link, useParams } from "react-router";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Gauge,
  GitBranch,
} from "lucide-react";

import { useTranslation } from "react-i18next";

import { featuredProjects } from "../../features/projects/data/featured-projects";

const projectIcons = [Droplets, GitBranch, Gauge] as const;

interface FeaturedProjectsProps {
  showViewAll?: boolean;
}

export default function FeaturedProjects({
  showViewAll = true,
}: FeaturedProjectsProps) {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="featured-projects-title"
      className="
        bg-brand-off-white
        py-20
        sm:py-24
        lg:py-28
      "
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Heading */}
        <div
          className="
          mb-12
          flex flex-col
          gap-6
          sm:mb-14
          lg:flex-row
          lg:items-end
          lg:justify-between
        "
        >
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-10 shrink-0 bg-brand-copper"
              />

              <p
                className="
                text-xs font-semibold
                tracking-widest
                text-brand-copper
                sm:text-sm
              "
              >
                {t("featuredProjects.eyebrow")}
              </p>
            </div>

            {/* Title */}
            <h2
              id="featured-projects-title"
              className="
                mt-6
                text-3xl font-bold leading-[1.5]
                text-brand-navy
                sm:text-4xl sm:leading-[1.4]
                lg:text-5xl lg:leading-[1.3]
              "
            >
              {t("featuredProjects.title")}
            </h2>

            {/* Description */}
            <p
              className="
              mt-5 max-w-2xl
              text-base leading-8
              text-brand-graphite
              sm:text-lg sm:leading-9
            "
            >
              {t("featuredProjects.description")}
            </p>
          </div>

          {/* View All Projects */}
          {showViewAll && (
            <Link
              to={`/${currentLocale}/projects`}
              className="
                inline-flex min-h-11
                shrink-0 items-center gap-3
                text-sm font-semibold
                text-brand-navy
                transition-colors
                hover:text-brand-copper
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
              "
            >
              <span>{t("featuredProjects.viewAll")}</span>

              <DirectionArrow size={18} aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Projects Grid */}
        <div
          className="
          grid grid-cols-1 gap-6
          md:grid-cols-2
          xl:grid-cols-3
        "
        >
          {featuredProjects.map((project, index) => {
            const Icon = projectIcons[index % projectIcons.length];

            const projectPath = `/${currentLocale}/projects/${project.slug}`;

            return (
              <article
                key={project.slug}
                className="
                  group flex h-full flex-col
                  overflow-hidden
                  rounded-2xl
                  border border-brand-light-gray
                  bg-white
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  motion-reduce:transform-none
                "
              >
                {/* Project Image */}
                <Link
                  to={projectPath}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="
                    relative block
                    aspect-[16/10]
                    overflow-hidden
                    bg-brand-navy
                  "
                >
                  {/* Image Fallback */}
                  <div
                    className="
                    absolute inset-0
                    grid place-items-center
                    text-brand-copper
                  "
                  >
                    <Icon size={64} strokeWidth={1.2} />
                  </div>

                  <img
                    src={project.coverImage}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="
                      absolute inset-0
                      h-full w-full
                      object-cover
                      transition-transform duration-700
                      group-hover:scale-105
                      motion-reduce:transition-none
                    "
                  />

                  {/* Image Overlay */}
                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute inset-0
                      bg-gradient-to-t
                      from-brand-navy/70
                      via-transparent
                      to-brand-navy/10
                    "
                  />

                  {/* Concept Badge */}
                  <span
                    className="
                    absolute top-4 start-4
                    rounded-md
                    border border-white/30
                    bg-brand-navy/85
                    px-3 py-2
                    text-xs font-semibold
                    text-white
                    backdrop-blur-sm
                  "
                  >
                    {t("featuredProjects.caseStudyLabel")}
                  </span>

                  {/* Project Number */}
                  <span
                    dir="ltr"
                    className="
                      absolute top-5 end-5
                      text-sm font-semibold
                      tracking-widest
                      text-white
                    "
                  >
                    0{index + 1}
                  </span>
                </Link>

                {/* Project Content */}
                <div
                  className="
                  flex flex-1 flex-col
                  p-5 sm:p-6
                "
                >
                  {/* Industry */}
                  <p
                    className="
                    text-xs font-semibold
                    tracking-wide
                    text-brand-copper
                  "
                  >
                    {t(project.industryKey)}
                  </p>

                  {/* Project Title */}
                  <h3
                    className="
                    mt-3
                    text-xl font-bold
                    leading-8
                    text-brand-navy
                  "
                  >
                    {t(project.titleKey)}
                  </h3>

                  {/* Project Description */}
                  <p
                    className="
                    mt-4
                    text-sm leading-7
                    text-brand-graphite
                  "
                  >
                    {t(project.cardDescriptionKey)}
                  </p>

                  {/* Explore Case Study */}
                  <div className="mt-auto pt-7">
                    <Link
                      to={projectPath}
                      aria-label={`${t("featuredProjects.exploreCaseStudy")}: ${t(project.titleKey)}`}
                      className="
                        group/link
                        inline-flex min-h-10
                        items-center gap-2
                        text-sm font-semibold
                        text-brand-blue
                        transition-colors
                        hover:text-brand-copper
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-brand-copper
                      "
                    >
                      <span>{t("featuredProjects.exploreCaseStudy")}</span>

                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                        className="
                          transition-transform duration-300
                          group-hover/link:translate-x-0.5
                          group-hover/link:-translate-y-0.5
                          motion-reduce:transition-none
                        "
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
