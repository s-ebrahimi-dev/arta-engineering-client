import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import {
  Search,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  LoaderCircle,
  X,
} from "lucide-react";

import { getAdminQuoteRequests } from "../features/admin/quote-requests/admin-quote-requests.api";

import type {
  AdminQuoteRequestListItem,
  AdminQuoteRequestPagination,
  AdminQuoteRequestStatus,
} from "../features/admin/quote-requests/admin-quote-request.types";

import { AdminApiError } from "../features/admin/api/admin-api.client";

type StatusFilter = "ALL" | AdminQuoteRequestStatus;

const PAGE_SIZE = 10;

const STATUS_OPTIONS: StatusFilter[] = [
  "ALL",
  "NEW",
  "UNDER_REVIEW",
  "QUOTED",
  "CLOSED",
];

const INITIAL_PAGINATION: AdminQuoteRequestPagination = {
  page: 1,
  pageSize: PAGE_SIZE,
  total: 0,
  totalPages: 0,
};

export default function AdminQuoteRequestsPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage ?? i18n.language;
  const isPersian = language.startsWith("fa");

  // API data
  const [requests, setRequests] = useState<AdminQuoteRequestListItem[]>([]);
  const [retryCount, setRetryCount] = useState(0);
  const [pagination, setPagination] =
    useState<AdminQuoteRequestPagination>(INITIAL_PAGINATION);

  // Filters
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");

  // Request state
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [page, setPage] = useState(1);

  // Fetch quote requests whenever filters or page change.
  useEffect(() => {
    let isActive = true;

    async function fetchRequests() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const result = await getAdminQuoteRequests({
          page,
          pageSize: PAGE_SIZE,
          status: statusFilter === "ALL" ? undefined : statusFilter,
          search: appliedSearch || undefined,
        });

        if (!isActive) return;

        setRequests(result.items);
        setPagination(result.pagination);
      } catch (error) {
        if (!isActive) return;

        if (error instanceof AdminApiError && error.status === 401) {
          navigate("/admin/login", { replace: true });
          return;
        }

        setErrorMessage(t("adminDashboard.quoteRequests.loadError"));
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void fetchRequests();

    return () => {
      isActive = false;
    };
  }, [page, statusFilter, appliedSearch, navigate, t, retryCount]);

  // Apply search.
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setPage(1);
    setAppliedSearch(searchInput.trim());
  }

  // Reset search and status filters.
  function handleClearFilters() {
    setSearchInput("");
    setAppliedSearch("");
    setStatusFilter("ALL");
    setPage(1);
  }

  function handleStatusChange(value: StatusFilter) {
    setStatusFilter(value);
    setPage(1);
  }

  // Format dates based on the selected language.
  function formatDate(value: string) {
    return new Intl.DateTimeFormat(isPersian ? "fa-IR" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(value));
  }

  // Status badge styles.
  function getStatusStyle(status: AdminQuoteRequestStatus) {
    const styles: Record<AdminQuoteRequestStatus, string> = {
      NEW: "bg-blue-50 text-blue-700",
      UNDER_REVIEW: "bg-amber-50 text-amber-700",
      QUOTED: "bg-emerald-50 text-emerald-700",
      CLOSED: "bg-gray-100 text-gray-600",
    };

    return styles[status];
  }

  const hasFilters = appliedSearch !== "" || statusFilter !== "ALL";

  const startItem =
    pagination.total === 0
      ? 0
      : (pagination.page - 1) * pagination.pageSize + 1;

  const endItem = Math.min(
    pagination.page * pagination.pageSize,
    pagination.total,
  );

  return (
    <section className="space-y-8">
      {/* Page heading */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-brand-copper">
          <ClipboardList size={17} />

          <span>ARTA ENGINEERING / ADMIN</span>
        </div>

        <h1 className="text-2xl font-bold text-brand-navy sm:text-3xl">
          {t("adminDashboard.quoteRequests.title")}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-brand-graphite/60">
          {t("adminDashboard.quoteRequests.description")}
        </p>
      </div>

      {/* Search and filters */}
      <div className="rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end">
          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1">
            <label
              htmlFor="quote-request-search"
              className="mb-2 block text-sm font-semibold text-brand-graphite"
            >
              {t("adminDashboard.quoteRequests.searchLabel")}
            </label>

            <div className="flex gap-2">
              <div className="relative min-w-0 flex-1">
                <Search
                  size={18}
                  className={`absolute top-1/2 -translate-y-1/2 text-brand-graphite/40 ${
                    isPersian ? "right-4" : "left-4"
                  }`}
                />

                <input
                  id="quote-request-search"
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder={t(
                    "adminDashboard.quoteRequests.searchPlaceholder",
                  )}
                  className={`w-full rounded-xl border border-brand-light-gray bg-white py-3 text-sm text-brand-graphite outline-none transition placeholder:text-brand-graphite/40 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 ${
                    isPersian ? "pl-4 pr-11" : "pl-11 pr-4"
                  }`}
                />
              </div>

              <button
                type="submit"
                className="flex shrink-0 items-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue"
              >
                <Search size={17} />

                <span>{t("adminDashboard.common.search")}</span>
              </button>
            </div>
          </form>

          {/* Status filter */}
          <div className="w-full lg:w-60">
            <label
              htmlFor="quote-request-status"
              className="mb-2 block text-sm font-semibold text-brand-graphite"
            >
              {t("adminDashboard.quoteRequests.statusFilter")}
            </label>

            <select
              id="quote-request-status"
              value={statusFilter}
              onChange={(event) =>
                handleStatusChange(event.target.value as StatusFilter)
              }
              className="w-full rounded-xl border border-brand-light-gray bg-white px-4 py-3 text-sm text-brand-graphite outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status === "ALL"
                    ? t("adminDashboard.quoteRequests.allStatuses")
                    : t(`adminDashboard.status.${status}`)}
                </option>
              ))}
            </select>
          </div>

          {/* Clear filters */}
          {hasFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-light-gray px-4 py-3 text-sm font-medium text-brand-graphite transition hover:bg-brand-light-gray/50"
            >
              <X size={17} />

              <span>{t("adminDashboard.quoteRequests.clearFilters")}</span>
            </button>
          )}
        </div>
      </div>

      {/* Error message */}
      {errorMessage && (
        <div
          role="alert"
          className="flex flex-col gap-4 rounded-xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm leading-6 text-red-700">{errorMessage}</p>

          <button
            type="button"
            onClick={() => setRetryCount((current) => current + 1)}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 sm:self-auto"
          >
            <RotateCcw size={16} />

            {t("adminDashboard.common.retry")}
          </button>
        </div>
      )}

      {/* Requests table */}
      <div className="overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-brand-light-gray px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <h2 className="font-bold text-brand-navy">
            {t("adminDashboard.overview.recentRequests")}
          </h2>

          <span className="text-xs text-brand-graphite/50">
            {t("adminDashboard.quoteRequests.showing", {
              from: startItem,
              to: endItem,
              total: pagination.total,
            })}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] border-collapse text-start">
            <thead>
              <tr className="bg-brand-off-white/70 text-xs font-semibold text-brand-graphite/65">
                <th className="px-5 py-4 text-start">
                  {t("adminDashboard.quoteRequests.columns.reference")}
                </th>

                <th className="px-5 py-4 text-start">
                  {t("adminDashboard.quoteRequests.columns.customer")}
                </th>

                <th className="px-5 py-4 text-start">
                  {t("adminDashboard.quoteRequests.columns.email")}
                </th>

                <th className="px-5 py-4 text-start">
                  {t("adminDashboard.quoteRequests.columns.product")}
                </th>

                <th className="px-5 py-4 text-start">
                  {t("adminDashboard.quoteRequests.columns.requestType")}
                </th>

                <th className="px-5 py-4 text-start">
                  {t("adminDashboard.quoteRequests.columns.quantity")}
                </th>

                <th className="px-5 py-4 text-start">
                  {t("adminDashboard.quoteRequests.columns.status")}
                </th>

                <th className="px-5 py-4 text-start">
                  {t("adminDashboard.quoteRequests.columns.date")}
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-brand-light-gray">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <LoaderCircle
                      size={28}
                      className="mx-auto animate-spin text-brand-copper"
                    />

                    <p className="mt-4 text-sm text-brand-graphite/60">
                      {t("adminDashboard.common.loading")}
                    </p>
                  </td>
                </tr>
              ) : errorMessage ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-16 text-center text-sm text-brand-graphite/50"
                  >
                    {t("adminDashboard.quoteRequests.loadError")}
                  </td>
                </tr>
              ) : requests.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <ClipboardList
                      size={30}
                      className="mx-auto text-brand-graphite/30"
                    />

                    <p className="mt-4 font-semibold text-brand-navy">
                      {t("adminDashboard.quoteRequests.emptyTitle")}
                    </p>

                    <p className="mt-2 text-sm text-brand-graphite/50">
                      {t("adminDashboard.quoteRequests.emptyDescription")}
                    </p>
                  </td>
                </tr>
              ) : (
                requests.map((request) => (
                  <tr
                    key={request.id}
                    className="text-sm transition hover:bg-brand-off-white/50"
                  >
                    {/* Reference */}
                    <td
                      className="whitespace-nowrap px-5 py-4 font-semibold text-brand-navy"
                      dir="ltr"
                    >
                      <Link
                        to={`/admin/quote-requests/${request.id}`}
                        className="transition hover:text-brand-copper hover:underline"
                      >
                        {request.referenceCode}
                      </Link>
                    </td>

                    {/* Customer */}
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-brand-graphite">
                      {request.firstName} {request.lastName}
                    </td>

                    {/* Email */}
                    <td
                      className="whitespace-nowrap px-5 py-4 text-brand-graphite/65"
                      dir="ltr"
                    >
                      {request.email}
                    </td>

                    {/* Product */}
                    <td className="whitespace-nowrap px-5 py-4 text-brand-graphite">
                      <span dir="ltr">{request.productSlug}</span>
                      <span className="mt-1 block text-xs text-brand-graphite/45">
                        {request.productCategory}
                      </span>
                    </td>

                    {/* Request type */}
                    <td className="whitespace-nowrap px-5 py-4 text-brand-graphite">
                      {t(`adminDashboard.requestTypes.${request.requestType}`)}
                    </td>

                    {/* Quantity */}
                    <td className="px-5 py-4 tabular-nums text-brand-graphite">
                      {request.quantity === null
                        ? "—"
                        : request.quantity.toLocaleString(
                            isPersian ? "fa-IR" : "en-US",
                          )}
                    </td>

                    {/* Status */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                          request.status,
                        )}`}
                      >
                        {t(`adminDashboard.status.${request.status}`)}
                      </span>
                    </td>

                    {/* Date */}
                    <td
                      className="whitespace-nowrap px-5 py-4 text-xs text-brand-graphite/60"
                      dir="ltr"
                    >
                      {formatDate(request.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!isLoading && !errorMessage && pagination.totalPages > 0 && (
          <div className="flex flex-col gap-4 border-t border-brand-light-gray px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm text-brand-graphite/60">
              {t("adminDashboard.quoteRequests.showing", {
                from: startItem,
                to: endItem,
                total: pagination.total,
              })}
            </p>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="inline-flex items-center gap-2 rounded-lg border border-brand-light-gray px-3 py-2 text-sm font-medium text-brand-graphite transition hover:bg-brand-off-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isPersian ? (
                  <ChevronRight size={17} />
                ) : (
                  <ChevronLeft size={17} />
                )}

                {t("adminDashboard.quoteRequests.previousPage")}
              </button>

              <span className="whitespace-nowrap text-sm tabular-nums text-brand-graphite/70">
                {pagination.page.toLocaleString(isPersian ? "fa-IR" : "en-US")}
                {" / "}
                {pagination.totalPages.toLocaleString(
                  isPersian ? "fa-IR" : "en-US",
                )}
              </span>

              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() =>
                  setPage((current) =>
                    Math.min(pagination.totalPages, current + 1),
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg border border-brand-light-gray px-3 py-2 text-sm font-medium text-brand-graphite transition hover:bg-brand-off-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                {t("adminDashboard.quoteRequests.nextPage")}

                {isPersian ? (
                  <ChevronLeft size={17} />
                ) : (
                  <ChevronRight size={17} />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
