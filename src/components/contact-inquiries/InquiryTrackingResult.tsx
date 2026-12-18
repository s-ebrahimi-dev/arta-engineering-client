import { useTranslation } from "react-i18next";

import { CalendarDays, Clock3, FileCheck2 } from "lucide-react";

import type {
  ContactInquiryStatus,
  ContactInquiryTrackingResult as TrackingResult,
} from "../../features/contact-inquiries/types";

interface InquiryTrackingResultProps {
  locale: string;
  result: TrackingResult;
}

const statusStyles: Record<ContactInquiryStatus, string> = {
  RECEIVED: "bg-blue-50 text-blue-700",
  UNDER_REVIEW: "bg-amber-50 text-amber-700",
  REPLIED: "bg-green-50 text-green-700",
  CLOSED: "bg-slate-100 text-slate-700",
};

export default function InquiryTrackingResult({
  locale,
  result,
}: InquiryTrackingResultProps) {
  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const dateFormatter = new Intl.DateTimeFormat(
    currentLocale === "fa" ? "fa-IR" : "en-US",
    {
      dateStyle: "medium",
      timeStyle: "short",
    },
  );

  const formatDate = (date: string) => dateFormatter.format(new Date(date));

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="inquiry-result-title"
      className="
        rounded-2xl
        border border-brand-light-gray
        bg-white
        p-6
        shadow-sm
        sm:p-8
      "
    >
      {/* Result Heading */}
      <div className="flex items-center gap-3">
        <div
          className="
            grid size-12 shrink-0
            place-items-center
            rounded-xl
            bg-brand-navy
            text-brand-copper
          "
        >
          <FileCheck2 size={23} aria-hidden="true" />
        </div>

        <div>
          <h2
            id="inquiry-result-title"
            className="
              text-xl font-bold
              text-brand-navy
              sm:text-2xl
            "
          >
            {t("trackingPage.result.title")}
          </h2>
        </div>
      </div>

      {/* Tracking Code */}
      <div
        className="
          mt-7 rounded-xl
          border border-brand-light-gray
          bg-brand-off-white
          p-5
        "
      >
        <p className="text-xs font-medium text-brand-graphite">
          {t("trackingPage.result.trackingCode")}
        </p>

        <code
          dir="ltr"
          className="
            mt-2 block
            break-all
            text-base font-bold
            tracking-wide
            text-brand-navy
            sm:text-lg
          "
        >
          {result.trackingCode}
        </code>
      </div>

      {/* Current Status */}
      <div className="mt-7">
        <p className="text-sm font-medium text-brand-graphite">
          {t("trackingPage.result.currentStatus")}
        </p>

        <div className="mt-3">
          <span
            className={`
              inline-flex items-center
              rounded-full
              px-4 py-2
              text-sm font-semibold
              ${statusStyles[result.status]}
            `}
          >
            {t(`trackingPage.statuses.${result.status}`)}
          </span>
        </div>
      </div>

      {/* Inquiry Dates */}
      <div
        className="
          mt-7 grid grid-cols-1
          gap-4
          sm:grid-cols-2
        "
      >
        {/* Created At */}
        <div
          className="
            flex items-start gap-3
            rounded-xl
            border border-brand-light-gray
            p-4
          "
        >
          <CalendarDays
            size={20}
            className="mt-0.5 shrink-0 text-brand-copper"
            aria-hidden="true"
          />

          <div className="min-w-0">
            <p className="text-xs text-brand-graphite">
              {t("trackingPage.result.createdAt")}
            </p>

            <time
              dateTime={result.createdAt}
              className="mt-2 block text-sm font-semibold text-brand-navy"
            >
              {formatDate(result.createdAt)}
            </time>
          </div>
        </div>

        {/* Updated At */}
        <div
          className="
            flex items-start gap-3
            rounded-xl
            border border-brand-light-gray
            p-4
          "
        >
          <Clock3
            size={20}
            className="mt-0.5 shrink-0 text-brand-copper"
            aria-hidden="true"
          />

          <div className="min-w-0">
            <p className="text-xs text-brand-graphite">
              {t("trackingPage.result.updatedAt")}
            </p>

            <time
              dateTime={result.updatedAt}
              className="mt-2 block text-sm font-semibold text-brand-navy"
            >
              {formatDate(result.updatedAt)}
            </time>
          </div>
        </div>
      </div>

      {/* Status History */}
      <div className="mt-9">
        <h3 className="text-lg font-bold text-brand-navy">
          {t("trackingPage.result.history")}
        </h3>

        <ol
          className="
            mt-5 space-y-6
            border-s-2 border-brand-light-gray
            ps-6
          "
        >
          {result.statusHistory.map((event, index) => {
            const isCurrentStatus = index === result.statusHistory.length - 1;

            return (
              <li
                key={`${event.status}-${event.createdAt}`}
                className="relative"
              >
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className={`
                    absolute -start-[31px]
                    top-1.5
                    size-3 rounded-full
                    border-2 border-white
                    ring-2
                    ${
                      isCurrentStatus
                        ? "bg-brand-copper ring-brand-copper/20"
                        : "bg-brand-light-gray ring-brand-light-gray/30"
                    }
                  `}
                />

                {/* Status Content */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p
                    className={`
                      text-sm font-semibold
                      ${
                        isCurrentStatus
                          ? "text-brand-navy"
                          : "text-brand-graphite"
                      }
                    `}
                  >
                    {t(`trackingPage.statuses.${event.status}`)}
                  </p>

                  <time
                    dateTime={event.createdAt}
                    className="text-xs text-brand-graphite/70"
                  >
                    {formatDate(event.createdAt)}
                  </time>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
