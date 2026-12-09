import { useEffect, useState } from "react";
import {
  FiSearch,
  FiFileText,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiEye,
  FiChevronLeft,
  FiChevronRight,
  FiRefreshCw,
  FiX,
} from "react-icons/fi";

import {
  getGenerationHistory,
  type GenerationHistoryItem,
  type GenerationStatus,
  type GenerationHistoryPagination,
} from "../../services/integrations/generationHistoryService";

type StatusFilter = "all" | GenerationStatus;

export default function HistoryPage() {
  const [history, setHistory] = useState<GenerationHistoryItem[]>([]);
  const [pagination, setPagination] =
    useState<GenerationHistoryPagination | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedGeneration, setSelectedGeneration] =
    useState<GenerationHistoryItem | null>(null);

  useEffect(() => {
    let isActive = true;

    const fetchHistory = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getGenerationHistory({
          page,
          limit: 10,
          search: search.trim() || undefined,
          status: statusFilter === "all" ? undefined : statusFilter,
        });

        if (!isActive) return;

        setHistory(response.data.history);
        setPagination(response.data.pagination);
      } catch (err) {
        if (!isActive) return;

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load generation history.",
        );
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchHistory();

    return () => {
      isActive = false;
    };
  }, [page, search, statusFilter]);

  const successCount = history.filter(
    (item) => item.status === "success",
  ).length;

  const pendingCount = history.filter(
    (item) => item.status === "pending",
  ).length;

  const failedCount = history.filter((item) => item.status === "failed").length;

  const getStatus = (status: GenerationStatus) => {
    switch (status) {
      case "success":
        return {
          label: "Successful",
          icon: <FiCheckCircle />,
          className: "bg-green-500/10 text-green-600",
        };

      case "pending":
        return {
          label: "Pending",
          icon: <FiClock />,
          className: "bg-amber-500/10 text-amber-600",
        };

      case "failed":
        return {
          label: "Failed",
          icon: <FiXCircle />,
          className: "bg-red-500/10 text-red-500",
        };
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const formatDuration = (duration: number) => {
    return `${(duration / 1000).toFixed(1)}s`;
  };

  const handleStatusChange = (value: StatusFilter) => {
    setStatusFilter(value);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleRetry = () => {
    // Changing the page triggers the fetching effect.
    // For a direct retry, reset the error and toggle loading.
    setError("");
    setPage((current) => current);
  };

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Generation History
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your AI-generated product content and generation results.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total generations</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground">
            {pagination?.totalRecords ?? 0}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Successful (this page)
          </p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {successCount}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Pending (this page)</p>
          <h2 className="mt-2 text-3xl font-bold text-amber-600">
            {pendingCount}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Failed (this page)</p>
          <h2 className="mt-2 text-3xl font-bold text-red-500">
            {failedCount}
          </h2>
        </div>
      </div>

      {/* History records */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-foreground">
              Generation records
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {pagination?.totalRecords ?? 0} total records found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />

              <input
                type="search"
                value={search}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm text-foreground outline-none focus:border-primary sm:w-60"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) =>
                handleStatusChange(event.target.value as StatusFilter)
              }
              className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            >
              <option value="all">All statuses</option>
              <option value="success">Successful</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-background/70 text-muted-foreground">
              <tr>
                <th className="px-5 py-4 font-medium">Product</th>
                <th className="px-5 py-4 font-medium">Category</th>
                <th className="px-5 py-4 font-medium">AI Model</th>
                <th className="px-5 py-4 font-medium">Duration</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                      <FiRefreshCw className="animate-spin" />
                      Loading generation history...
                    </div>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <FiXCircle className="mx-auto text-3xl text-red-500" />
                    <p className="mt-3 font-medium text-foreground">
                      Unable to load generation history
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {error}
                    </p>
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
                    >
                      <FiRefreshCw />
                      Retry
                    </button>
                  </td>
                </tr>
              ) : (
                <>
                  {history.map((item) => {
                    const status = getStatus(item.status);

                    return (
                      <tr
                        key={item._id}
                        className="transition hover:bg-background/50"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                              <FiFileText />
                            </div>

                            <span className="font-medium text-foreground">
                              {item.productName}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-muted-foreground">
                          {item.category}
                        </td>

                        <td className="px-5 py-4 text-foreground">
                          {item.model}
                        </td>

                        <td className="px-5 py-4 text-muted-foreground">
                          {formatDuration(item.duration)}
                        </td>

                        <td className="px-5 py-4 text-muted-foreground">
                          {formatDate(item.createdAt)}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                          >
                            {status.icon}
                            {status.label}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedGeneration(item)}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                          >
                            <FiEye />
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {history.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center">
                        <FiFileText className="mx-auto text-3xl text-muted-foreground" />
                        <p className="mt-3 font-medium text-foreground">
                          No generation records found
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Try changing your search or status filter.
                        </p>
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && !error && pagination && pagination.totalRecords > 0 && (
          <div className="flex flex-col gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Page {pagination.currentPage} of{" "}
              {Math.max(pagination.totalPages, 1)}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!pagination.hasPreviousPage}
                onClick={() => setPage((current) => current - 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft />
                Previous
              </button>

              <button
                type="button"
                disabled={!pagination.hasNextPage}
                onClick={() => setPage((current) => current + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <FiChevronRight />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Generation details modal */}
      {selectedGeneration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="generation-details-title"
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-border bg-background p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2
                id="generation-details-title"
                className="text-lg font-semibold text-foreground"
              >
                Generation details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedGeneration(null)}
                className="rounded-lg p-2 text-muted-foreground hover:bg-background"
                aria-label="Close details"
              >
                <FiX />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-muted-foreground">Product</p>
                <p className="mt-1 font-medium text-foreground">
                  {selectedGeneration.productName}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">Category</p>
                <p className="mt-1 text-foreground">
                  {selectedGeneration.category}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">AI model</p>
                <p className="mt-1 text-foreground">
                  {selectedGeneration.model}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">Duration</p>
                <p className="mt-1 text-foreground">
                  {formatDuration(selectedGeneration.duration)}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">Created at</p>
                <p className="mt-1 text-foreground">
                  {formatDate(selectedGeneration.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">Features submitted</p>
                {selectedGeneration.features.length > 0 ? (
                  <ul className="mt-2 list-inside list-disc space-y-1 text-foreground">
                    {selectedGeneration.features.map((feature, index) => (
                      <li key={`${feature}-${index}`}>{feature}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-foreground">No features recorded.</p>
                )}
              </div>

              {selectedGeneration.errorMessage && (
                <div className="rounded-lg bg-red-500/10 p-3">
                  <p className="font-medium text-red-600">Error details</p>
                  <p className="mt-1 text-red-500">
                    {selectedGeneration.errorMessage}
                  </p>
                </div>
              )}

              {selectedGeneration.product && (
                <div>
                  <p className="text-muted-foreground">Generated product</p>
                  <p className="mt-1 font-medium text-foreground">
                    {selectedGeneration.product.name}
                  </p>
                  <p className="text-muted-foreground">
                    Product status: {selectedGeneration.product.status}
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedGeneration(null)}
              className="mt-6 w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
