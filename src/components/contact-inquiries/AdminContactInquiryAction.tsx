import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";

import { useParams } from "react-router";

import { useTranslation } from "react-i18next";

import { CheckCircle2, LoaderCircle, ShieldCheck } from "lucide-react";

import { ContactInquiryApiError } from "../../features/contact-inquiries/api/contact-inquiry.api";

import { getContactInquiryRepository } from "../../features/contact-inquiries/repositories/contact-inquiry-repository.factory";

import type {
  ContactInquiryAdminActionPreviewData,
  ContactInquiryAdminActionTargetStatus,
} from "../../features/contact-inquiries/types";

import StatusToast from "../shared/StatusToast";
import type { StatusToastType } from "../shared/StatusToast";

type AdminActionErrorKey =
  | "invalidLink"
  | "alreadyUsed"
  | "invalidTransition"
  | "rateLimited"
  | "generic";

interface AdminActionToastState {
  type: StatusToastType;
  title: string;
  message: string;
}

// Map API errors to translation keys
function getAdminActionErrorKey(error: unknown): AdminActionErrorKey {
  if (error instanceof ContactInquiryApiError) {
    if (error.status === 429 || error.code === "RATE_LIMIT_EXCEEDED") {
      return "rateLimited";
    }

    if (error.code === "ADMIN_ACTION_ALREADY_USED") {
      return "alreadyUsed";
    }

    if (error.code === "INVALID_STATUS_TRANSITION") {
      return "invalidTransition";
    }

    if (error.status === 404 || error.code === "ADMIN_ACTION_INVALID") {
      return "invalidLink";
    }
  }

  return "generic";
}

export default function AdminContactInquiryAction() {
  const { locale } = useParams();
  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  // Read admin action parameters once from the initial URL.
  const [adminActionParams] = useState(() => {
    const currentUrl = new URL(window.location.href);

    const fragmentParams = new URLSearchParams(currentUrl.hash.slice(1));

    return {
      trackingCode:
        fragmentParams.get("trackingCode") ??
        currentUrl.searchParams.get("trackingCode") ??
        "",

      token:
        fragmentParams.get("token") ??
        currentUrl.searchParams.get("token") ??
        "",
    };
  });

  const { trackingCode, token } = adminActionParams;
  // Remove sensitive parameters from the browser address bar.
  useEffect(() => {
    const currentUrl = new URL(window.location.href);

    const fragmentParams = new URLSearchParams(currentUrl.hash.slice(1));

    const hasAdminActionParams =
      fragmentParams.has("trackingCode") ||
      fragmentParams.has("token") ||
      currentUrl.searchParams.has("trackingCode") ||
      currentUrl.searchParams.has("token");

    if (!hasAdminActionParams) return;

    // Remove Fragment parameters.
    currentUrl.hash = "";

    // Remove legacy Query String parameters.
    currentUrl.searchParams.delete("trackingCode");
    currentUrl.searchParams.delete("token");

    // Replace the current browser history entry.
    window.history.replaceState(
      window.history.state,
      "",
      `${currentUrl.pathname}${currentUrl.search}`,
    );
  }, []);

  const [preview, setPreview] =
    useState<ContactInquiryAdminActionPreviewData | null>(null);

  const [selectedStatus, setSelectedStatus] = useState<
    ContactInquiryAdminActionTargetStatus | ""
  >("");

  const [updatedStatus, setUpdatedStatus] =
    useState<ContactInquiryAdminActionTargetStatus | null>(null);

  const [error, setError] = useState<AdminActionErrorKey | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isDemoUnavailable, setIsDemoUnavailable] = useState(false);

  const [toast, setToast] = useState<AdminActionToastState | null>(null);

  // Load and verify the admin action link.
  useEffect(() => {
    let isActive = true;

    setIsLoading(true);
    setError(null);
    setPreview(null);
    setUpdatedStatus(null);
    setIsConfirming(false);
    setIsDemoUnavailable(false);

    if (!trackingCode || !token) {
      setError("invalidLink");
      setIsLoading(false);

      return () => {
        isActive = false;
      };
    }

    const loadPreview = async () => {
      try {
        const repository = getContactInquiryRepository();

        const operation = await repository.previewAdminAction({
          trackingCode,
          token,
        });

        if (!isActive) return;

        if (operation.mode === "demo") {
          setIsDemoUnavailable(true);

          setToast({
            type: "info",
            title: t("adminActionPage.demo.title"),
            message: t("adminActionPage.demo.message"),
          });

          return;
        }

        setPreview(operation.data);
        setSelectedStatus(operation.data.allowedStatuses[0] ?? "");
      } catch (error) {
        if (!isActive) return;

        setError(getAdminActionErrorKey(error));
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadPreview();

    return () => {
      isActive = false;
    };
  }, [trackingCode, token, t]);

  // Automatically dismiss the notification.
  useEffect(() => {
    if (!toast) return;

    const timeoutId = window.setTimeout(() => {
      setToast(null);
    }, 5500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toast]);

  // Prepare status update confirmation.
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedStatus || isUpdating) return;

    setError(null);
    setIsConfirming(true);
  };

  // Submit the confirmed status update.
  const handleConfirmUpdate = async () => {
    if (!selectedStatus || isUpdating) return;

    setError(null);
    setIsUpdating(true);

    try {
      const repository = getContactInquiryRepository();

      const operation = await repository.updateStatusFromAdminAction({
        trackingCode,
        token,
        status: selectedStatus,
      });

      if (operation.mode === "demo") {
        setIsDemoUnavailable(true);
        setIsConfirming(false);

        setToast({
          type: "info",
          title: t("adminActionPage.demo.title"),
          message: t("adminActionPage.demo.message"),
        });

        return;
      }

      setPreview((current) =>
        current
          ? {
              ...current,
              currentStatus: operation.data.status,
              allowedStatuses: [],
            }
          : current,
      );

      setUpdatedStatus(operation.data.status);
      setIsConfirming(false);
    } catch (error) {
      const errorKey = getAdminActionErrorKey(error);

      setError(errorKey);
      setIsConfirming(false);

      // Do not allow another action with an invalid or consumed token.
      if (errorKey === "invalidLink" || errorKey === "alreadyUsed") {
        setPreview(null);
      }
    } finally {
      setIsUpdating(false);
    }
  };

  const handleStatusChange = (value: string) => {
    setSelectedStatus(value as ContactInquiryAdminActionTargetStatus);
    setError(null);
    setIsConfirming(false);
  };

  const handleCancelConfirmation = () => {
    setIsConfirming(false);
  };

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="admin-action-title"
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
          closeLabel={t("adminActionPage.demo.close")}
          onClose={() => setToast(null)}
        />
      )}

      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div
          className="
            rounded-2xl
            border border-brand-light-gray
            bg-white
            p-6
            shadow-sm
            sm:p-8
            lg:p-10
          "
        >
          {/* Page Heading */}
          <div className="flex items-start gap-4">
            <div
              className="
                flex size-12 shrink-0 items-center justify-center
                rounded-xl
                bg-brand-copper/10
                text-brand-copper
              "
            >
              <ShieldCheck size={25} aria-hidden="true" />
            </div>

            <div>
              <h1
                id="admin-action-title"
                className="
                  text-2xl font-bold
                  text-brand-navy
                  sm:text-3xl
                "
              >
                {t("adminActionPage.title")}
              </h1>

              <p
                className="
                  mt-3
                  text-sm leading-7
                  text-brand-graphite
                "
              >
                {t("adminActionPage.description")}
              </p>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div
              className="
                flex min-h-48
                flex-col items-center justify-center
                gap-4
              "
              role="status"
              aria-live="polite"
            >
              <LoaderCircle
                size={32}
                className="animate-spin text-brand-copper"
                aria-hidden="true"
              />

              <p className="text-sm text-brand-graphite">
                {t("adminActionPage.loading")}
              </p>
            </div>
          )}

          {/* Error State */}
          {!isLoading && error && (
            <div
              role="alert"
              className="
                mt-8 rounded-xl
                border border-red-200
                bg-red-50
                p-5
                text-sm leading-7
                text-red-700
              "
            >
              {t(`adminActionPage.errors.${error}`)}
            </div>
          )}

          {/* Demo State */}
          {!isLoading && isDemoUnavailable && (
            <div
              className="
                mt-8 rounded-xl
                border border-brand-light-gray
                bg-brand-off-white
                p-5
              "
            >
              <p className="text-sm leading-7 text-brand-graphite">
                {t("adminActionPage.demo.message")}
              </p>
            </div>
          )}

          {/* Inquiry Preview */}
          {!isLoading && preview && (
            <div className="mt-8 space-y-8">
              <div
                className="
                  rounded-xl
                  border border-brand-light-gray
                  p-5
                  sm:p-6
                "
              >
                <h2
                  className="
                    text-lg font-bold
                    text-brand-navy
                  "
                >
                  {t("adminActionPage.inquiry.title")}
                </h2>

                <div className="mt-5 space-y-5">
                  {/* Tracking Code */}
                  <div>
                    <p className="text-xs font-medium text-brand-graphite/70">
                      {t("adminActionPage.inquiry.trackingCode")}
                    </p>

                    <p
                      dir="ltr"
                      className="
                        mt-1 break-all
                        text-sm font-semibold
                        text-brand-navy
                      "
                    >
                      {preview.trackingCode}
                    </p>
                  </div>

                  {/* Customer */}
                  <div>
                    <p className="text-xs font-medium text-brand-graphite/70">
                      {t("adminActionPage.inquiry.customer")}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-brand-navy">
                      {preview.customerName}
                    </p>
                  </div>

                  {/* Subject */}
                  <div>
                    <p className="text-xs font-medium text-brand-graphite/70">
                      {t("adminActionPage.inquiry.subject")}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-brand-navy">
                      {preview.subject}
                    </p>
                  </div>

                  {/* Current Status */}
                  <div>
                    <p className="text-xs font-medium text-brand-graphite/70">
                      {t("adminActionPage.inquiry.currentStatus")}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-brand-copper">
                      {t(`adminActionPage.status.${preview.currentStatus}`)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Successful Update */}
              {updatedStatus && (
                <div
                  role="status"
                  className="
                    rounded-xl
                    border border-green-200
                    bg-green-50
                    p-5
                    sm:p-6
                  "
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={22}
                      className="shrink-0 text-green-700"
                      aria-hidden="true"
                    />

                    <h2 className="font-bold text-green-800">
                      {t("adminActionPage.success.title")}
                    </h2>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-green-800">
                    {t("adminActionPage.success.message")}
                  </p>

                  <p className="mt-2 text-sm font-semibold text-green-800">
                    {t(`adminActionPage.status.${updatedStatus}`)}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-green-800">
                    {updatedStatus === "CLOSED"
                      ? t("adminActionPage.success.closed")
                      : t("adminActionPage.success.nextEmail")}
                  </p>
                </div>
              )}

              {/* Status Selection */}
              {!updatedStatus &&
                preview.allowedStatuses.length > 0 &&
                !isDemoUnavailable && (
                  <div>
                    <form onSubmit={handleSubmit}>
                      <label
                        htmlFor="admin-inquiry-status"
                        className="
                          text-sm font-semibold
                          text-brand-navy
                        "
                      >
                        {t("adminActionPage.status.label")}
                      </label>

                      <select
                        id="admin-inquiry-status"
                        name="status"
                        required
                        value={selectedStatus}
                        disabled={isConfirming || isUpdating}
                        onChange={(event) =>
                          handleStatusChange(event.target.value)
                        }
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
                          focus:border-brand-copper
                          focus:ring-2
                          focus:ring-brand-copper/10
                          disabled:cursor-not-allowed
                          disabled:opacity-60
                        "
                      >
                        {preview.allowedStatuses.map((status) => (
                          <option key={status} value={status}>
                            {t(`adminActionPage.status.${status}`)}
                          </option>
                        ))}
                      </select>

                      {!isConfirming && (
                        <button
                          type="submit"
                          disabled={!selectedStatus || isUpdating}
                          className="
                            mt-6 inline-flex min-h-12
                            w-full items-center justify-center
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
                          {t("adminActionPage.actions.submit")}
                        </button>
                      )}
                    </form>

                    {/* Explicit Confirmation */}
                    {isConfirming && (
                      <div
                        role="alertdialog"
                        aria-labelledby="admin-confirmation-title"
                        aria-describedby="admin-confirmation-description"
                        className="
                          mt-6 rounded-xl
                          border border-brand-copper/30
                          bg-brand-off-white
                          p-5
                          sm:p-6
                        "
                      >
                        <h3
                          id="admin-confirmation-title"
                          className="font-bold text-brand-navy"
                        >
                          {t("adminActionPage.confirmation.title")}
                        </h3>

                        <p
                          id="admin-confirmation-description"
                          className="
                            mt-3 text-sm leading-7
                            text-brand-graphite
                          "
                        >
                          {t("adminActionPage.confirmation.description")}
                        </p>

                        <p className="mt-3 text-sm font-semibold text-brand-copper">
                          {t(`adminActionPage.status.${selectedStatus}`)}
                        </p>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                          <button
                            type="button"
                            onClick={handleConfirmUpdate}
                            disabled={isUpdating}
                            className="
                              inline-flex min-h-12 flex-1
                              items-center justify-center gap-2
                              rounded-lg
                              bg-brand-copper
                              px-5 py-3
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
                            {isUpdating ? (
                              <>
                                <LoaderCircle
                                  size={18}
                                  className="animate-spin"
                                  aria-hidden="true"
                                />

                                {t("adminActionPage.confirmation.updating")}
                              </>
                            ) : (
                              t("adminActionPage.confirmation.confirm")
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={handleCancelConfirmation}
                            disabled={isUpdating}
                            className="
                              min-h-12 flex-1
                              rounded-lg
                              border border-brand-light-gray
                              px-5 py-3
                              text-sm font-semibold
                              text-brand-graphite
                              transition-colors duration-300
                              hover:bg-brand-light-gray/40
                              disabled:cursor-not-allowed
                              disabled:opacity-60
                            "
                          >
                            {t("adminActionPage.confirmation.cancel")}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              {/* No Further Actions */}
              {!updatedStatus && preview.allowedStatuses.length === 0 && (
                <p
                  className="
                      rounded-xl
                      bg-brand-off-white
                      p-5
                      text-sm leading-7
                      text-brand-graphite
                    "
                >
                  {t("adminActionPage.success.closed")}
                </p>
              )}
            </div>
          )}

          {/* Back to Home */}
          {!isLoading && (
            <div className="mt-8 border-t border-brand-light-gray pt-6">
              <a
                href={`/${currentLocale}`}
                className="
                  text-sm font-semibold
                  text-brand-copper
                  transition-colors
                  hover:text-brand-navy
                "
              >
                {t("adminActionPage.actions.backToHome")}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
