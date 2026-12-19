import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useTranslation } from "react-i18next";

import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  FileText,
  LoaderCircle,
  Package,
  UserRound,
  Download,
  RefreshCw,
  Save,
} from "lucide-react";

import {
  getAdminQuoteRequestById,
  downloadAdminQuoteRequestAttachment,
  updateAdminQuoteRequestStatus,
} from "../features/admin/quote-requests/admin-quote-requests.api";

import type {
  AdminQuoteRequestDetail,
  AdminQuoteRequestStatus,
} from "../features/admin/quote-requests/admin-quote-request.types";

import { AdminApiError } from "../features/admin/api/admin-api.client";

type DetailError = "notFound" | "loadError" | null;
const ALLOWED_NEXT_STATUSES: Record<
  AdminQuoteRequestStatus,
  AdminQuoteRequestStatus[]
> = {
  NEW: ["UNDER_REVIEW", "CLOSED"],
  UNDER_REVIEW: ["QUOTED", "CLOSED"],
  QUOTED: ["CLOSED"],
  CLOSED: [],
};
export default function AdminQuoteRequestDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage ?? i18n.language;
  const isPersian = language.startsWith("fa");

  const [request, setRequest] = useState<AdminQuoteRequestDetail | null>(null);
  const [downloadingAttachmentId, setDownloadingAttachmentId] = useState<
    string | null
  >(null);
  const [selectedStatus, setSelectedStatus] = useState<
    AdminQuoteRequestStatus | ""
  >("");

  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const [statusUpdateMessage, setStatusUpdateMessage] = useState("");
  const [statusUpdateError, setStatusUpdateError] = useState("");
  const [downloadError, setDownloadError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorType, setErrorType] = useState<DetailError>(null);

  // Fetch request details.
  useEffect(() => {
    let isActive = true;

    async function fetchRequest() {
      if (!id) {
        setErrorType("notFound");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setErrorType(null);

      try {
        const result = await getAdminQuoteRequestById(id);

        if (isActive) {
          setRequest(result);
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

    void fetchRequest();

    return () => {
      isActive = false;
    };
  }, [id, navigate]);
  async function handleStatusUpdate() {
    if (!id || !request || !selectedStatus || isUpdatingStatus) {
      return;
    }

    const confirmed = window.confirm(t("adminDashboard.actions.confirmUpdate"));

    if (!confirmed) return;

    setIsUpdatingStatus(true);
    setStatusUpdateError("");
    setStatusUpdateMessage("");

    try {
      await updateAdminQuoteRequestStatus(request.id, selectedStatus);

      // Fetch the updated details and status history.
      const updatedRequest = await getAdminQuoteRequestById(id);

      setRequest(updatedRequest);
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
  async function handleDownloadAttachment(attachmentId: string) {
    if (!request || downloadingAttachmentId) return;

    const attachment = request.attachments.find(
      (item) => item.id === attachmentId,
    );

    if (!attachment) return;

    setDownloadingAttachmentId(attachmentId);
    setDownloadError("");

    try {
      const result = await downloadAdminQuoteRequestAttachment(
        request.id,
        attachmentId,
      );

      const objectUrl = window.URL.createObjectURL(result.blob);

      const link = document.createElement("a");

      link.href = objectUrl;
      link.download = result.filename || attachment.originalFilename;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => {
        window.URL.revokeObjectURL(objectUrl);
      }, 1000);
    } catch (error) {
      if (error instanceof AdminApiError && error.status === 401) {
        navigate("/admin/login", { replace: true });
        return;
      }

      setDownloadError(t("adminDashboard.requestDetails.downloadError"));
    } finally {
      setDownloadingAttachmentId(null);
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

  // Format file sizes.
  function formatFileSize(value: string) {
    const bytes = Number(value);

    if (!Number.isFinite(bytes) || bytes < 0) {
      return "—";
    }

    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function getStatusStyle(status: AdminQuoteRequestStatus) {
    const styles: Record<AdminQuoteRequestStatus, string> = {
      NEW: "bg-blue-50 text-blue-700",
      UNDER_REVIEW: "bg-amber-50 text-amber-700",
      QUOTED: "bg-emerald-50 text-emerald-700",
      CLOSED: "bg-gray-100 text-gray-600",
    };

    return styles[status];
  }

  const backLink = (
    <Link
      to="/admin/quote-requests"
      className="inline-flex items-center gap-2 text-sm font-medium text-brand-graphite/60 transition hover:text-brand-blue"
    >
      {isPersian ? <ArrowRight size={17} /> : <ArrowLeft size={17} />}

      {t("adminDashboard.quoteRequests.title")}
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
  if (errorType || !request) {
    return (
      <section className="space-y-6">
        {backLink}

        <div className="rounded-2xl border border-brand-light-gray bg-white p-8 text-center shadow-sm">
          <FileText size={32} className="mx-auto text-brand-graphite/30" />

          <p className="mt-4 text-sm leading-7 text-brand-graphite/70">
            {errorType === "notFound"
              ? t("adminDashboard.requestDetails.notFound")
              : t("adminDashboard.requestDetails.loadError")}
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
                {t("adminDashboard.requestDetails.title")}
              </h1>

              <p
                dir="ltr"
                className="mt-2 text-sm font-semibold text-brand-graphite/60"
              >
                {request.referenceCode}
              </p>
            </div>

            <span
              className={`inline-flex w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(request.status)}`}
            >
              {t(`adminDashboard.status.${request.status}`)}
            </span>
          </div>
        </div>
      </div>
      {/* Update request status */}
      <section className="rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.actions.updateStatus")}
          </h2>

          <p className="mt-2 text-sm text-brand-graphite/55">
            {t("adminDashboard.requestDetails.statusHistory")}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="w-full sm:max-w-sm">
            <label
              htmlFor="next-request-status"
              className="mb-2 block text-sm font-medium text-brand-graphite"
            >
              {t("adminDashboard.quoteRequests.statusFilter")}
            </label>

            <select
              id="next-request-status"
              value={selectedStatus}
              onChange={(event) => {
                setSelectedStatus(
                  event.target.value as AdminQuoteRequestStatus | "",
                );

                setStatusUpdateError("");
                setStatusUpdateMessage("");
              }}
              disabled={
                isUpdatingStatus ||
                ALLOWED_NEXT_STATUSES[request.status].length === 0
              }
              className="w-full rounded-xl border border-brand-light-gray bg-white px-4 py-3 text-sm text-brand-graphite outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 disabled:cursor-not-allowed disabled:bg-brand-off-white disabled:opacity-60"
            >
              <option value="" disabled>
                —
              </option>

              {ALLOWED_NEXT_STATUSES[request.status].map((status) => (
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
      {/* Customer information */}
      <section className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6">
          <UserRound size={20} className="text-brand-copper" />

          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.requestDetails.customerInformation")}
          </h2>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
          <DetailField
            label={t("adminDashboard.requestDetails.firstName")}
            value={request.firstName}
          />

          <DetailField
            label={t("adminDashboard.requestDetails.lastName")}
            value={request.lastName}
          />

          <DetailField
            label={t("adminDashboard.requestDetails.email")}
            value={request.email}
            direction="ltr"
          />

          <DetailField
            label={t("adminDashboard.requestDetails.phone")}
            value={request.phone}
            direction="ltr"
          />

          <DetailField
            label={t("adminDashboard.requestDetails.companyName")}
            value={request.companyName}
          />

          <DetailField
            label={t("adminDashboard.requestDetails.country")}
            value={request.country}
          />

          <DetailField
            label={t("adminDashboard.requestDetails.jobTitle")}
            value={request.jobTitle}
          />
        </div>
      </section>

      {/* Product information */}
      <section className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6">
          <Package size={20} className="text-brand-copper" />

          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.requestDetails.productInformation")}
          </h2>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
          <DetailField
            label={t("adminDashboard.requestDetails.product")}
            value={request.productSlug}
            direction="ltr"
          />

          <DetailField
            label={t("adminDashboard.requestDetails.category")}
            value={request.productCategory}
            direction="ltr"
          />

          <DetailField
            label={t("adminDashboard.requestDetails.quantity")}
            value={
              request.quantity === null
                ? null
                : request.quantity.toLocaleString(isPersian ? "fa-IR" : "en-US")
            }
          />

          <DetailField
            label={t("adminDashboard.requestDetails.requestType")}
            value={t(`adminDashboard.requestTypes.${request.requestType}`)}
          />

          <DetailField
            label={t("adminDashboard.requestDetails.locale")}
            value={request.locale.toUpperCase()}
            direction="ltr"
          />
        </div>
      </section>

      {/* Technical requirements */}
      <section className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6">
          <FileText size={20} className="text-brand-copper" />

          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.requestDetails.technicalRequirements")}
          </h2>
        </div>

        <div className="p-5 sm:p-6">
          <p
            className="whitespace-pre-wrap text-sm leading-8 text-brand-graphite/75"
            dir="auto"
          >
            {request.technicalRequirements ||
              t("adminDashboard.requestDetails.noValue")}
          </p>
        </div>
      </section>

      {/* Attachments */}
      <section className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6">
          <FileText size={20} className="text-brand-copper" />

          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.requestDetails.attachments")}
          </h2>
        </div>

        <div className="p-5 sm:p-6">
          {downloadError && (
            <p
              role="alert"
              className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {downloadError}
            </p>
          )}
          {request.attachments.length === 0 ? (
            <p className="text-sm text-brand-graphite/50">
              {t("adminDashboard.requestDetails.noAttachments")}
            </p>
          ) : (
            <div className="space-y-3">
              {request.attachments.map((attachment) => (
                <div
                  key={attachment.id}
                  className="flex flex-col gap-3 rounded-xl border border-brand-light-gray p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-copper">
                      <FileText size={21} />
                    </div>

                    <div className="min-w-0">
                      <p
                        dir="auto"
                        className="truncate text-sm font-semibold text-brand-navy"
                      >
                        {attachment.originalFilename}
                      </p>

                      <p className="mt-1 text-xs text-brand-graphite/50">
                        {formatFileSize(attachment.fileSize)}
                        {" · "}
                        {attachment.mimeType}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    <span className="text-xs text-brand-graphite/50">
                      {formatDate(attachment.createdAt)}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        void handleDownloadAttachment(attachment.id)
                      }
                      disabled={downloadingAttachmentId !== null}
                      className="inline-flex items-center gap-2 rounded-lg bg-brand-navy px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {downloadingAttachmentId === attachment.id ? (
                        <LoaderCircle size={15} className="animate-spin" />
                      ) : (
                        <Download size={15} />
                      )}

                      {downloadingAttachmentId === attachment.id
                        ? t("adminDashboard.requestDetails.downloading")
                        : t("adminDashboard.requestDetails.download")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Status history */}
      <section className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6">
          <Clock3 size={20} className="text-brand-copper" />

          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.requestDetails.statusHistory")}
          </h2>
        </div>

        <div className="p-5 sm:p-6">
          {request.statusHistory.length === 0 ? (
            <p className="text-sm text-brand-graphite/50">
              {t("adminDashboard.requestDetails.noValue")}
            </p>
          ) : (
            <div className="space-y-5">
              {request.statusHistory.map((event) => (
                <div key={event.id} className="flex gap-4">
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-navy/5 text-brand-copper">
                    <Clock3 size={17} />
                  </div>

                  <div className="min-w-0 flex-1 border-b border-brand-light-gray pb-5 last:border-0 last:pb-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="text-brand-graphite/60">
                        {event.fromStatus
                          ? t(`adminDashboard.status.${event.fromStatus}`)
                          : t("adminDashboard.requestDetails.noValue")}
                      </span>

                      <span className="text-brand-graphite/40">→</span>

                      <span className="font-semibold text-brand-navy">
                        {t(`adminDashboard.status.${event.toStatus}`)}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-brand-graphite/50">
                      <span>
                        {event.adminEmail ||
                          t("adminDashboard.requestDetails.system")}
                      </span>

                      <span>
                        {event.source === "SYSTEM"
                          ? t("adminDashboard.requestDetails.system")
                          : t("adminDashboard.requestDetails.admin")}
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

      {/* Request timestamps */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-brand-light-gray bg-white p-5">
          <p className="text-xs text-brand-graphite/50">
            {t("adminDashboard.requestDetails.submittedAt")}
          </p>

          <p className="mt-2 text-sm font-medium text-brand-navy">
            {formatDate(request.createdAt)}
          </p>
        </div>

        <div className="rounded-xl border border-brand-light-gray bg-white p-5">
          <p className="text-xs text-brand-graphite/50">
            {t("adminDashboard.requestDetails.updatedAt")}
          </p>

          <p className="mt-2 text-sm font-medium text-brand-navy">
            {formatDate(request.updatedAt)}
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
        {value || t("adminDashboard.requestDetails.noValue")}
      </p>
    </div>
  );
}
