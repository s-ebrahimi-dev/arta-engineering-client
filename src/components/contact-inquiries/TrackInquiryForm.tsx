import { useEffect, useState } from "react";

import type { SubmitEvent } from "react";

import { useParams } from "react-router";

import { useTranslation } from "react-i18next";

import { Search, LoaderCircle } from "lucide-react";

import { ContactInquiryApiError } from "../../features/contact-inquiries/api/contact-inquiry.api";

import { getContactInquiryRepository } from "../../features/contact-inquiries/repositories/contact-inquiry-repository.factory";

import StatusToast from "../shared/StatusToast";

import type { StatusToastType } from "../shared/StatusToast";
import type { ContactInquiryTrackingResult } from "../../features/contact-inquiries/types";

import InquiryTrackingResult from "./InquiryTrackingResult";

type TrackingErrorKey = "notFound" | "rateLimited" | "generic";
interface TrackingToastState {
  type: StatusToastType;
  title: string;
  message: string;
}
export default function TrackInquiryForm() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const [trackingCode, setTrackingCode] = useState("");
  const [email, setEmail] = useState("");

  const [result, setResult] = useState<ContactInquiryTrackingResult | null>(
    null,
  );

  const [error, setError] = useState<TrackingErrorKey | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [toast, setToast] = useState<TrackingToastState | null>(null);
  useEffect(() => {
    if (!toast) return;

    const timeoutId = window.setTimeout(() => {
      setToast(null);
    }, 5500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toast]);
  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    setError(null);
    setResult(null);
    setToast(null);
    setIsSubmitting(true);

    try {
      const repository = getContactInquiryRepository();

      const operation = await repository.track({
        trackingCode,
        email,
      });

      // Demo Mode
      if (operation.mode === "demo") {
        setToast({
          type: "info",
          title: t("trackingPage.demo.title"),
          message: t("trackingPage.demo.message"),
        });

        return;
      }

      // API Mode
      setResult(operation.data);
    } catch (error) {
      if (error instanceof ContactInquiryApiError) {
        if (
          error.status === 404 &&
          error.code === "CONTACT_INQUIRY_NOT_FOUND"
        ) {
          setError("notFound");
        } else if (error.status === 429) {
          setError("rateLimited");
        } else {
          setError("generic");
        }
      } else {
        setError("generic");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTrackingCodeChange = (value: string) => {
    setTrackingCode(value.toUpperCase());
    setError(null);
    setResult(null);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setError(null);
    setResult(null);
  };

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="tracking-form-title"
      className="
      bg-brand-off-white
      py-20
      sm:py-24
      lg:py-28
    "
    >
      {/* Toast */}
      {toast && (
        <StatusToast
          type={toast.type}
          title={toast.title}
          message={toast.message}
          closeLabel={t("trackingPage.demo.close")}
          onClose={() => setToast(null)}
        />
      )}

      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        {/* Tracking Form */}
        <form
          onSubmit={handleSubmit}
          className="
            rounded-2xl
            border border-brand-light-gray
            bg-white
            p-6
            shadow-sm
            sm:p-8 lg:p-10
          "
        >
          {/* Form Heading */}
          <div>
            <h2
              id="tracking-form-title"
              className="
                text-2xl font-bold
                text-brand-navy
                sm:text-3xl
              "
            >
              {t("trackingPage.form.title")}
            </h2>

            <p
              className="
              mt-3
              text-sm leading-7
              text-brand-graphite
            "
            >
              {t("trackingPage.form.description")}
            </p>
          </div>

          {/* Form Fields */}
          <div className="mt-8 space-y-6">
            {/* Tracking Code */}
            <div>
              <label
                htmlFor="inquiry-tracking-code"
                className="
                  text-sm font-semibold
                  text-brand-navy
                "
              >
                {t("trackingPage.form.trackingCode")}
              </label>

              <input
                id="inquiry-tracking-code"
                name="trackingCode"
                type="text"
                dir="ltr"
                required
                maxLength={32}
                pattern="ART-CI-[0-9]{4}-[A-Fa-f0-9]{20}"
                autoComplete="off"
                spellCheck={false}
                value={trackingCode}
                onChange={(event) =>
                  handleTrackingCodeChange(event.target.value)
                }
                placeholder={t("trackingPage.form.trackingCodePlaceholder")}
                className="
                  mt-2 min-h-12 w-full
                  rounded-lg
                  border border-brand-light-gray
                  bg-brand-off-white
                  px-4 py-3
                  text-sm
                  text-brand-graphite
                  outline-none
                  transition-colors
                  placeholder:text-brand-graphite/50
                  focus:border-brand-copper
                  focus:ring-2
                  focus:ring-brand-copper/10
                "
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="inquiry-tracking-email"
                className="
                  text-sm font-semibold
                  text-brand-navy
                "
              >
                {t("trackingPage.form.email")}
              </label>

              <input
                id="inquiry-tracking-email"
                name="email"
                type="email"
                dir="ltr"
                required
                maxLength={254}
                autoComplete="email"
                value={email}
                onChange={(event) => handleEmailChange(event.target.value)}
                placeholder={t("trackingPage.form.emailPlaceholder")}
                className="
                  mt-2 min-h-12 w-full
                  rounded-lg
                  border border-brand-light-gray
                  bg-brand-off-white
                  px-4 py-3
                  text-sm
                  text-brand-graphite
                  outline-none
                  transition-colors
                  placeholder:text-brand-graphite/50
                  focus:border-brand-copper
                  focus:ring-2
                  focus:ring-brand-copper/10
                "
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p
              role="alert"
              className="
                mt-6 rounded-lg
                border border-red-200
                bg-red-50
                p-4
                text-sm leading-7
                text-red-700
              "
            >
              {t(`trackingPage.errors.${error}`)}
            </p>
          )}

          {/* Submit Button */}
          <div className="mt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="
                inline-flex min-h-12
                w-full
                items-center justify-center
                gap-3
                rounded-lg
                bg-brand-copper
                px-7 py-3
                text-sm font-semibold
                text-white
                transition-colors duration-300
                hover:bg-brand-navy
                disabled:cursor-not-allowed
                disabled:opacity-60
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
                motion-reduce:transition-none
              "
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                    aria-hidden="true"
                  />

                  {t("trackingPage.form.submitting")}
                </>
              ) : (
                <>
                  <Search size={18} aria-hidden="true" />

                  {t("trackingPage.form.submit")}
                </>
              )}
            </button>
          </div>
        </form>

        {/* Tracking Result */}
        {result && (
          <div className="mt-8">
            <InquiryTrackingResult locale={currentLocale} result={result} />
          </div>
        )}
      </div>
    </section>
  );
}
