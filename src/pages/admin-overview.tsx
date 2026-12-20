import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import {
  Archive,
  Clock3,
  FileCheck2,
  FilePlus2,
  LayoutDashboard,
  ShieldCheck,
  ClipboardList,
  MessageSquareText,
  Mail,
  CheckCircle2,
} from "lucide-react";

import { AdminApiError } from "../features/admin/api/admin-api.client";
import {
  getAdminQuoteRequestStats,
  getAdminQuoteRequests,
} from "../features/admin/quote-requests/admin-quote-requests.api";
import { getAdminContactInquiryStats } from "../features/admin/contact-inquiries/admin-contact-inquiry.api";

import type {
  AdminContactInquiryStats,
  AdminContactInquiryStatus,
} from "../features/admin/contact-inquiries/admin-contact-inquiry.types";
import type {
  AdminQuoteRequestStats,
  AdminQuoteRequestListItem,
  AdminQuoteRequestStatus,
} from "../features/admin/quote-requests/admin-quote-request.types";
import { getAdminContactInquiries } from "../features/admin/contact-inquiries/admin-contact-inquiry.api";
import type { AdminContactInquiryListItem } from "../features/admin/contact-inquiries/admin-contact-inquiry.types";
const STATUS_STYLES: Record<AdminQuoteRequestStatus, string> = {
  NEW: "bg-blue-50 text-blue-700",
  UNDER_REVIEW: "bg-amber-50 text-amber-700",
  QUOTED: "bg-emerald-50 text-emerald-700",
  CLOSED: "bg-brand-graphite/10 text-brand-graphite",
};
const CONTACT_INQUIRY_STATUS_STYLES: Record<AdminContactInquiryStatus, string> =
  {
    RECEIVED: "bg-blue-50 text-blue-700",
    UNDER_REVIEW: "bg-amber-50 text-amber-700",
    REPLIED: "bg-emerald-50 text-emerald-700",
    CLOSED: "bg-brand-graphite/10 text-brand-graphite",
  };

export default function AdminOverviewPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [stats, setStats] = useState<AdminQuoteRequestStats | null>(null);
  const [recentRequests, setRecentRequests] = useState<
    AdminQuoteRequestListItem[]
  >([]);
  const [recentInquiries, setRecentInquiries] = useState<
    AdminContactInquiryListItem[]
  >([]);
  const [contactInquiryStats, setContactInquiryStats] =
    useState<AdminContactInquiryStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadDashboardData() {
      try {
        setIsLoading(true);
        setHasError(false);

        const [
          statsResult,
          requestsResult,
          contactInquiryStatsResult,
          inquiriesResult,
        ] = await Promise.all([
          getAdminQuoteRequestStats(),

          getAdminQuoteRequests({
            page: 1,
            pageSize: 5,
          }),

          getAdminContactInquiryStats(),

          getAdminContactInquiries({
            page: 1,
            pageSize: 5,
          }),
        ]);

        if (isMounted) {
          setStats(statsResult);
          setRecentRequests(requestsResult.items);
          setContactInquiryStats(contactInquiryStatsResult);
          setRecentInquiries(inquiriesResult.items);
        }
      } catch (error) {
        if (!isMounted) return;

        if (error instanceof AdminApiError && error.status === 401) {
          navigate("/admin/login", { replace: true });
          return;
        }

        setHasError(true);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadDashboardData();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const statCards = [
    {
      key: "totalRequests",
      value: stats?.total,
      icon: ClipboardList,
      iconStyle: "bg-brand-navy/10 text-brand-navy",
    },
    {
      key: "newRequests",
      value: stats?.new,
      icon: FilePlus2,
      iconStyle: "bg-blue-50 text-blue-700",
    },
    {
      key: "underReview",
      value: stats?.underReview,
      icon: Clock3,
      iconStyle: "bg-amber-50 text-amber-700",
    },
    {
      key: "quoted",
      value: stats?.quoted,
      icon: FileCheck2,
      iconStyle: "bg-emerald-50 text-emerald-700",
    },
    {
      key: "closed",
      value: stats?.closed,
      icon: Archive,
      iconStyle: "bg-brand-graphite/10 text-brand-graphite",
    },
  ] as const;
  const contactInquiryStatCards = [
    {
      key: "totalContactInquiries",
      value: contactInquiryStats?.total,
      icon: MessageSquareText,
      iconStyle: "bg-brand-navy/10 text-brand-navy",
    },
    {
      key: "receivedInquiries",
      value: contactInquiryStats?.received,
      icon: Mail,
      iconStyle: "bg-blue-50 text-blue-700",
    },
    {
      key: "underReviewInquiries",
      value: contactInquiryStats?.underReview,
      icon: Clock3,
      iconStyle: "bg-amber-50 text-amber-700",
    },
    {
      key: "repliedInquiries",
      value: contactInquiryStats?.replied,
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 text-emerald-700",
    },
    {
      key: "closedInquiries",
      value: contactInquiryStats?.closed,
      icon: Archive,
      iconStyle: "bg-brand-graphite/10 text-brand-graphite",
    },
  ] as const;
  function formatDate(dateString: string) {
    return new Intl.DateTimeFormat(i18n.language, {
      dateStyle: "medium",
    }).format(new Date(dateString));
  }

  return (
    <section className="space-y-8">
      {/* Page heading */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-brand-copper">
          <LayoutDashboard size={17} />
          <span>ARTA ENGINEERING / ADMIN</span>
        </div>

        <h1 className="text-2xl font-bold text-brand-navy sm:text-3xl">
          {t("adminDashboard.overview.title")}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-brand-graphite/60">
          {t("adminDashboard.overview.description")}
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.key}
              className="rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-brand-graphite/60">
                  {t(`adminDashboard.overview.${card.key}`)}
                </p>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.iconStyle}`}
                >
                  <Icon size={20} />
                </div>
              </div>

              <div className="mt-5">
                {isLoading ? (
                  <div className="h-9 w-16 animate-pulse rounded-lg bg-brand-light-gray" />
                ) : (
                  <p className="text-3xl font-bold tabular-nums text-brand-navy">
                    {card.value ?? "—"}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* Contact Inquiry Statistics */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-brand-navy">
          {t("adminDashboard.overview.contactInquiryStatistics")}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {contactInquiryStatCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.key}
                className="rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-brand-graphite/60">
                    {t(`adminDashboard.overview.${card.key}`)}
                  </p>

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.iconStyle}`}
                  >
                    <Icon size={20} />
                  </div>
                </div>

                <div className="mt-5">
                  {isLoading ? (
                    <div className="h-9 w-16 animate-pulse rounded-lg bg-brand-light-gray" />
                  ) : (
                    <p className="text-3xl font-bold tabular-nums text-brand-navy">
                      {card.value ?? "—"}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Dashboard error */}
      {hasError && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-red-700">
            {t("adminDashboard.overview.loadError")}
          </p>

          <button
            type="button"
            onClick={() => navigate(0)}
            className="text-sm font-semibold text-red-700 underline underline-offset-4"
          >
            {t("adminDashboard.common.retry")}
          </button>
        </div>
      )}

      {/* Recent Requests */}
      <div className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        {/* Section heading */}
        <div className="flex items-center justify-between gap-4 border-b border-brand-light-gray p-5 sm:px-6">
          <h2 className="text-lg font-bold text-brand-navy">
            {t("adminDashboard.overview.recentRequests")}
          </h2>

          <button
            type="button"
            onClick={() => navigate("/admin/quote-requests")}
            className="shrink-0 text-sm font-semibold text-brand-copper transition-colors hover:text-brand-navy"
          >
            {t("adminDashboard.overview.viewAll")}
          </button>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="divide-y divide-brand-light-gray">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex animate-pulse items-center gap-4 px-5 py-5 sm:px-6"
              >
                <div className="h-4 w-28 rounded bg-brand-light-gray" />
                <div className="h-4 flex-1 rounded bg-brand-light-gray" />
                <div className="h-4 w-24 rounded bg-brand-light-gray" />
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !hasError && recentRequests.length === 0 && (
          <div className="px-6 py-12 text-center">
            <p className="text-sm text-brand-graphite/60">
              {t("adminDashboard.overview.noRecentRequests")}
            </p>
          </div>
        )}

        {/* Requests table */}
        {!isLoading && !hasError && recentRequests.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="bg-brand-light-gray/40 text-brand-graphite/60">
                <tr>
                  <th className="px-5 py-4 text-start font-semibold sm:px-6">
                    {t("adminDashboard.quoteRequests.columns.reference")}
                  </th>

                  <th className="px-5 py-4 text-start font-semibold">
                    {t("adminDashboard.quoteRequests.columns.customer")}
                  </th>

                  <th className="px-5 py-4 text-start font-semibold">
                    {t("adminDashboard.quoteRequests.columns.product")}
                  </th>

                  <th className="px-5 py-4 text-start font-semibold">
                    {t("adminDashboard.quoteRequests.columns.status")}
                  </th>

                  <th className="px-5 py-4 text-start font-semibold sm:px-6">
                    {t("adminDashboard.quoteRequests.columns.date")}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-brand-light-gray">
                {recentRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="transition-colors hover:bg-brand-light-gray/20"
                  >
                    <td className="px-5 py-4 sm:px-6">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/admin/quote-requests/${request.id}`)
                        }
                        className="font-semibold text-brand-copper transition-colors hover:text-brand-navy"
                      >
                        {request.referenceCode}
                      </button>
                    </td>

                    <td className="px-5 py-4">
                      <div className="font-medium text-brand-navy">
                        {request.firstName} {request.lastName}
                      </div>

                      <div className="mt-1 text-xs text-brand-graphite/50">
                        {request.email}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-brand-graphite">
                        {request.productSlug}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[request.status]}`}
                      >
                        {t(`adminDashboard.status.${request.status}`)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-brand-graphite/60 sm:px-6">
                      {formatDate(request.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Contact Inquiries */}
      <div className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        {/* Section heading */}
        <div className="flex items-center justify-between gap-4 border-b border-brand-light-gray p-5 sm:px-6">
          <h2 className="text-lg font-bold text-brand-navy">
            {t("adminDashboard.overview.recentContactInquiries")}
          </h2>

          <button
            type="button"
            onClick={() => navigate("/admin/contact-inquiries")}
            className="shrink-0 text-sm font-semibold text-brand-copper transition-colors hover:text-brand-navy"
          >
            {t("adminDashboard.overview.viewAll")}
          </button>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="divide-y divide-brand-light-gray">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex animate-pulse items-center gap-4 px-5 py-5 sm:px-6"
              >
                <div className="h-4 w-32 rounded bg-brand-light-gray" />
                <div className="h-4 flex-1 rounded bg-brand-light-gray" />
                <div className="h-4 w-24 rounded bg-brand-light-gray" />
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !hasError && recentInquiries.length === 0 && (
          <div className="px-6 py-12 text-center">
            <p className="text-sm text-brand-graphite/60">
              {t("adminDashboard.overview.noRecentContactInquiries")}
            </p>
          </div>
        )}

        {/* Contact inquiries table */}
        {!isLoading && !hasError && recentInquiries.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="bg-brand-light-gray/40 text-brand-graphite/60">
                <tr>
                  <th className="px-5 py-4 text-start font-semibold sm:px-6">
                    {t("adminDashboard.contactInquiries.columns.trackingCode")}
                  </th>

                  <th className="px-5 py-4 text-start font-semibold">
                    {t("adminDashboard.contactInquiries.columns.sender")}
                  </th>

                  <th className="px-5 py-4 text-start font-semibold">
                    {t("adminDashboard.contactInquiries.columns.subject")}
                  </th>

                  <th className="px-5 py-4 text-start font-semibold">
                    {t("adminDashboard.contactInquiries.columns.status")}
                  </th>

                  <th className="px-5 py-4 text-start font-semibold sm:px-6">
                    {t("adminDashboard.contactInquiries.columns.date")}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-brand-light-gray">
                {recentInquiries.map((inquiry) => (
                  <tr
                    key={inquiry.id}
                    className="transition-colors hover:bg-brand-light-gray/20"
                  >
                    {/* Tracking Code */}
                    <td className="px-5 py-4 sm:px-6">
                      <button
                        type="button"
                        dir="ltr"
                        onClick={() =>
                          navigate(`/admin/contact-inquiries/${inquiry.id}`)
                        }
                        className="font-semibold text-brand-copper transition-colors hover:text-brand-navy"
                      >
                        {inquiry.trackingCode}
                      </button>
                    </td>

                    {/* Sender */}
                    <td className="px-5 py-4">
                      <div className="font-medium text-brand-navy">
                        {inquiry.fullName}
                      </div>

                      <div
                        dir="ltr"
                        className="mt-1 text-xs text-brand-graphite/50"
                      >
                        {inquiry.email}
                      </div>
                    </td>

                    {/* Subject */}
                    <td className="max-w-64 px-5 py-4">
                      <span
                        className="block truncate text-brand-graphite"
                        title={inquiry.subject}
                      >
                        {inquiry.subject}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${CONTACT_INQUIRY_STATUS_STYLES[inquiry.status]}`}
                      >
                        {t(`adminDashboard.status.${inquiry.status}`)}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="whitespace-nowrap px-5 py-4 text-brand-graphite/60 sm:px-6">
                      {formatDate(inquiry.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Welcome panel */}
      <div className="rounded-2xl border border-brand-light-gray bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-copper">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand-navy">
              {t("adminDashboard.overview.welcome")}
            </h2>

            <p className="mt-2 text-sm leading-7 text-brand-graphite/60">
              {t("adminDashboard.overview.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
