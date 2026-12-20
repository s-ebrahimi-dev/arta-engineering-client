import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useTranslation } from "react-i18next";

import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  FileText,
  LoaderCircle,
  MessageSquareText,
  RefreshCw,
  Save,
  UserRound,
} from "lucide-react";

import {
  getAdminContactInquiryById,
  updateAdminContactInquiryStatus,
} from "../features/admin/contact-inquiries/admin-contact-inquiry.api";

import type {
  AdminContactInquiryDetail,
  AdminContactInquiryStatus,
  AdminContactInquiryTargetStatus,
} from "../features/admin/contact-inquiries/admin-contact-inquiry.types";

import { AdminApiError } from "../features/admin/api/admin-api.client";

type DetailError = "notFound" | "loadError" | null;

const ALLOWED_NEXT_STATUSES: Record<
  AdminContactInquiryStatus,
  AdminContactInquiryTargetStatus[]
> = {
  RECEIVED: ["UNDER_REVIEW", "CLOSED"],
  UNDER_REVIEW: ["REPLIED", "CLOSED"],
  REPLIED: ["CLOSED"],
  CLOSED: [],
};

export default function AdminContactInquiryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage ?? i18n.language;
  const isPersian = language.startsWith("fa");

  const [inquiry, setInquiry] = useState<AdminContactInquiryDetail | null>(
    null,
  );

  const [selectedStatus, setSelectedStatus] = useState<
    AdminContactInquiryTargetStatus | ""
  >("");

  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const [statusUpdateMessage, setStatusUpdateMessage] = useState("");
  const [statusUpdateError, setStatusUpdateError] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [errorType, setErrorType] = useState<DetailError>(null);

  // Fetch contact inquiry details.
  useEffect(() => {
    let isActive = true;

    async function fetchInquiry() {
      if (!id) {
        setErrorType("notFound");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setErrorType(null);

      try {
        const result = await getAdminContactInquiryById(id);

        if (isActive) {
          setInquiry(result);
        }
      } catch (error) {
        if (!isActive) return;

        if (error instanceof AdminApiError && error.status === 401) {
          navigate("/admin/login", { replace: true });
          return;
        }

        if (error instanceof AdminApiError && error.status === 404) {
          setErrorType("notFound");
        } else {
          setErrorType("loadError");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void fetchInquiry();

    return () => {
      isActive = false;
    };
  }, [id, navigate]);

  // Update contact inquiry status.
  async function handleStatusUpdate() {
    if (!id || !inquiry || !selectedStatus || isUpdatingStatus) {
      return;
    }

    const confirmed = window.confirm(t("adminDashboard.actions.confirmUpdate"));

    if (!confirmed) return;

    setIsUpdatingStatus(true);
    setStatusUpdateError("");
    setStatusUpdateMessage("");

    try {
      await updateAdminContactInquiryStatus(inquiry.id, selectedStatus);

      // Fetch updated details and status history.
      const updatedInquiry = await getAdminContactInquiryById(id);

      setInquiry(updatedInquiry);
      setSelectedStatus("");

      setStatusUpdateMessage(t("adminDashboard.actions.statusUpdated"));
    } catch (error) {
      if (error instanceof AdminApiError && error.status === 401) {
        navigate("/admin/login", { replace: true });
        return;
      }

      if (
        error instanceof AdminApiError &&
        error.code === "INVALID_STATUS_TRANSITION"
      ) {
        setStatusUpdateError(t("adminDashboard.actions.invalidTransition"));
      } else if (error instanceof AdminApiError && error.status === 409) {
        setStatusUpdateError(t("adminDashboard.actions.statusConflict"));
      } else {
        setStatusUpdateError(t("adminDashboard.actions.updateError"));
      }
    } finally {
      setIsUpdatingStatus(false);
    }
  }

  // Format dates.
  function formatDate(value: string) {
    return new Intl.DateTimeFormat(isPersian ? "fa-IR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  }

  // Status badge styles.
  function getStatusStyle(status: AdminContactInquiryStatus) {
    const styles: Record<AdminContactInquiryStatus, string> = {
      RECEIVED: "bg-blue-50 text-blue-700",
      UNDER_REVIEW: "bg-amber-50 text-amber-700",
      REPLIED: "bg-emerald-50 text-emerald-700",
      CLOSED: "bg-gray-100 text-gray-600",
    };

    return styles[status];
  }

  const backLink = (
    <Link
      to="/admin/contact-inquiries"
      className="inline-flex items-center gap-2 text-sm font-medium text-brand-graphite/60 transition hover:text-brand-blue"
    >
      {isPersian ? <ArrowRight size={17} /> : <ArrowLeft size={17} />}

      {t("adminDashboard.contactInquiries.title")}
    </Link>
  );

  // Loading state.
  if (isLoading) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center">
        <LoaderCircle size={30} className="animate-spin text-brand-copper" />

        <p className="mt-4 text-sm text-brand-graphite/60">
          {t("adminDashboard.common.loading")}
        </p>
      </div>
    );
  }

  // Error state.
  if (errorType || !inquiry) {
    return (
      <section className="space-y-6">
        {backLink}

        <div className="rounded-2xl border border-brand-light-gray bg-white p-8 text-center shadow-sm">
          <FileText size={32} className="mx-auto text-brand-graphite/30" />

          <p className="mt-4 text-sm leading-7 text-brand-graphite/70">
            {errorType === "notFound"
              ? t("adminDashboard.contactInquiryDetails.notFound")
              : t("adminDashboard.contactInquiryDetails.loadError")}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      {/* Page heading */}
      <div className="space-y-5">
        {backLink}

        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-brand-copper">
            <FileText size={17} />

            <span>ARTA ENGINEERING / ADMIN</span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-brand-navy sm:text-3xl">
                {t("adminDashboard.contactInquiryDetails.title")}
              </h1>

              <p
                dir="ltr"
                className="mt-2 text-sm font-semibold text-brand-graphite/60"
              >
                {inquiry.trackingCode}
              </p>
            </div>

            <span
              className={`inline-flex w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(inquiry.status)}`}
            >
              {t(`adminDashboard.status.${inquiry.status}`)}
            </span>
          </div>
        </div>
      </div>

      {/* Update inquiry status */}
      <section className="rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.actions.updateStatus")}
          </h2>

          <p className="mt-2 text-sm text-brand-graphite/55">
            {t("adminDashboard.contactInquiryDetails.statusHistory")}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="w-full sm:max-w-sm">
            <label
              htmlFor="next-contact-inquiry-status"
              className="mb-2 block text-sm font-medium text-brand-graphite"
            >
              {t("adminDashboard.contactInquiries.statusFilter")}
            </label>

            <select
              id="next-contact-inquiry-status"
              value={selectedStatus}
              onChange={(event) => {
                setSelectedStatus(
                  event.target.value as AdminContactInquiryTargetStatus | "",
                );

                setStatusUpdateError("");
                setStatusUpdateMessage("");
              }}
              disabled={
                isUpdatingStatus ||
                ALLOWED_NEXT_STATUSES[inquiry.status].length === 0
              }
              className="w-full rounded-xl border border-brand-light-gray bg-white px-4 py-3 text-sm text-brand-graphite outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 disabled:cursor-not-allowed disabled:bg-brand-off-white disabled:opacity-60"
            >
              <option value="" disabled>
                —
              </option>

              {ALLOWED_NEXT_STATUSES[inquiry.status].map((status) => (
                <option key={status} value={status}>
                  {t(`adminDashboard.status.${status}`)}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => void handleStatusUpdate()}
            disabled={!selectedStatus || isUpdatingStatus}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isUpdatingStatus ? (
              <RefreshCw size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}

            {isUpdatingStatus
              ? t("adminDashboard.common.saving")
              : t("adminDashboard.actions.updateStatus")}
          </button>
        </div>

        {statusUpdateError && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {statusUpdateError}
          </p>
        )}

        {statusUpdateMessage && (
          <p
            role="status"
            className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          >
            {statusUpdateMessage}
          </p>
        )}
      </section>

      {/* Sender information */}
      <section className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6">
          <UserRound size={20} className="text-brand-copper" />

          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.contactInquiryDetails.senderInformation")}
          </h2>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
          <DetailField
            label={t("adminDashboard.contactInquiryDetails.fullName")}
            value={inquiry.fullName}
          />

          <DetailField
            label={t("adminDashboard.contactInquiryDetails.email")}
            value={inquiry.email}
            direction="ltr"
          />

          <DetailField
            label={t("adminDashboard.contactInquiryDetails.companyName")}
            value={inquiry.companyName}
          />

          <DetailField
            label={t("adminDashboard.contactInquiryDetails.locale")}
            value={inquiry.locale}
            direction="ltr"
          />
        </div>
      </section>

      {/* Message information */}
      <section className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6">
          <MessageSquareText size={20} className="text-brand-copper" />

          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.contactInquiryDetails.messageInformation")}
          </h2>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          <DetailField
            label={t("adminDashboard.contactInquiryDetails.subject")}
            value={inquiry.subject}
          />

          <div>
            <p className="mb-2 text-xs font-medium text-brand-graphite/50">
              {t("adminDashboard.contactInquiryDetails.messageContent")}
            </p>

            <p
              dir="auto"
              className="whitespace-pre-wrap break-words rounded-xl bg-brand-off-white/60 p-4 text-sm leading-8 text-brand-graphite/75"
            >
              {inquiry.message}
            </p>
          </div>
        </div>
      </section>

      {/* Status history */}
      <section className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6">
          <Clock3 size={20} className="text-brand-copper" />

          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.contactInquiryDetails.statusHistory")}
          </h2>
        </div>

        <div className="p-5 sm:p-6">
          {inquiry.statusHistory.length === 0 ? (
            <p className="text-sm text-brand-graphite/50">
              {t("adminDashboard.contactInquiryDetails.noValue")}
            </p>
          ) : (
            <div className="space-y-5">
              {inquiry.statusHistory.map((event) => (
                <div key={event.id} className="flex gap-4">
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-navy/5 text-brand-copper">
                    <Clock3 size={17} />
                  </div>

                  <div className="min-w-0 flex-1 border-b border-brand-light-gray pb-5 last:border-0 last:pb-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="text-brand-graphite/60">
                        {event.fromStatus
                          ? t(`adminDashboard.status.${event.fromStatus}`)
                          : t("adminDashboard.contactInquiryDetails.noValue")}
                      </span>

                      <span className="text-brand-graphite/40">
                        {isPersian ? "←" : "→"}
                      </span>

                      <span className="font-semibold text-brand-navy">
                        {t(`adminDashboard.status.${event.toStatus}`)}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-brand-graphite/50">
                      <span>
                        {event.adminEmail ??
                          t(
                            `adminDashboard.contactInquiryDetails.historyActors.${event.source}`,
                          )}
                      </span>

                      <span>{formatDate(event.createdAt)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Inquiry timestamps */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-brand-light-gray bg-white p-5">
          <p className="text-xs text-brand-graphite/50">
            {t("adminDashboard.contactInquiryDetails.submittedAt")}
          </p>

          <p className="mt-2 text-sm font-medium text-brand-navy">
            {formatDate(inquiry.createdAt)}
          </p>
        </div>

        <div className="rounded-xl border border-brand-light-gray bg-white p-5">
          <p className="text-xs text-brand-graphite/50">
            {t("adminDashboard.contactInquiryDetails.updatedAt")}
          </p>

          <p className="mt-2 text-sm font-medium text-brand-navy">
            {formatDate(inquiry.updatedAt)}
          </p>
        </div>
      </div>
    </section>
  );
}

// Reusable detail field.
interface DetailFieldProps {
  label: string;
  value: string | null;
  direction?: "ltr" | "rtl" | "auto";
}

function DetailField({ label, value, direction }: DetailFieldProps) {
  const { t } = useTranslation();

  return (
    <div className="min-w-0">
      <p className="mb-2 text-xs font-medium text-brand-graphite/50">{label}</p>

      <p
        dir={direction ?? "auto"}
        className="break-words text-sm font-medium text-brand-graphite"
      >
        {value || t("adminDashboard.contactInquiryDetails.noValue")}
      </p>
    </div>
  );
}
