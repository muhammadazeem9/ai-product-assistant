import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiPackage,
  FiFilter,
  FiX,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiRefreshCw,
  FiPlus,
} from "react-icons/fi";

import {
  productService,
  type Product,
  type ProductStatus,
  type ProductListData,
} from "../../services/integrations/productService";

const statusConfig: Record<
  ProductStatus,
  { label: string; className: string; icon: typeof FiClock }
> = {
  draft: {
    label: "Pending review",
    className:
      "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
    icon: FiClock,
  },
  approved: {
    label: "Approved",
    className:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
    icon: FiCheckCircle,
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400",
    icon: FiXCircle,
  },
};

const getErrorMessage = (error: unknown): string => {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = (error as { response?: { data?: { message?: string } } })
      .response;

    if (response?.data?.message) {
      return response.data.message;
    }
  }

  return error instanceof Error
    ? error.message
    : "Something went wrong while loading products.";
};

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState<ProductStatus | "all">(
    "all",
  );

  const [pagination, setPagination] = useState<
    ProductListData["pagination"] | null
  >(null);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const navigate = useNavigate();

  useEffect(() => {
    let isCancelled = false;

    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await productService.getProducts({
          page,
          limit: 10,
          ...(selectedStatus !== "all" && {
            status: selectedStatus,
          }),
          ...(search.trim() && {
            search: search.trim(),
          }),
        });

        if (!isCancelled) {
          setProducts(result.products);
          setPagination(result.pagination);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(getErrorMessage(err));
          setProducts([]);
          setPagination(null);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    // Debounce search to avoid an API request on every keystroke.
    const timeoutId = setTimeout(fetchProducts, 300);

    return () => {
      isCancelled = true;
      clearTimeout(timeoutId);
    };
  }, [page, search, selectedStatus, retryCount]);

  const draftCount = products.filter(
    (product) => product.status === "draft",
  ).length;

  const approvedCount = products.filter(
    (product) => product.status === "approved",
  ).length;

  const rejectedCount = products.filter(
    (product) => product.status === "rejected",
  ).length;

  const hasActiveFilters = search.trim() !== "" || selectedStatus !== "all";

  const resetFilters = () => {
    setSearch("");
    setSelectedStatus("all");
    setPage(1);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-app-text">
            Product Management
          </h1>
          <p className="mt-1 text-sm text-app-muted">
            Manage your products and monitor their AI content status.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-app-border bg-surface px-4 py-2.5">
            <FiPackage size={17} className="text-accent" />
            <span className="text-sm font-medium text-app-text">
              {pagination?.totalProducts ?? 0} Products
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate("/generate-product")}
            className="flex items-center gap-2 rounded-lg border border-app-border bg-surface px-4 py-2.5"
          >
            <FiPlus size={17} className="text-accent" />
            <span className="text-sm font-medium text-app-text">
              Add Product
            </span>
          </button>
        </div>
      </section>

      {/* Product status summary */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-app-border bg-surface p-5">
          <div className="flex items-center gap-2 text-amber-600">
            <FiClock size={18} />
            <span className="text-sm font-medium">Pending Review</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-app-text">{draftCount}</p>
          <p className="mt-1 text-xs text-app-muted">On this page</p>
        </div>

        <div className="rounded-xl border border-app-border bg-surface p-5">
          <div className="flex items-center gap-2 text-emerald-600">
            <FiCheckCircle size={18} />
            <span className="text-sm font-medium">Approved</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-app-text">
            {approvedCount}
          </p>
          <p className="mt-1 text-xs text-app-muted">On this page</p>
        </div>

        <div className="rounded-xl border border-app-border bg-surface p-5">
          <div className="flex items-center gap-2 text-red-600">
            <FiXCircle size={18} />
            <span className="text-sm font-medium">Rejected</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-app-text">
            {rejectedCount}
          </p>
          <p className="mt-1 text-xs text-app-muted">On this page</p>
        </div>
      </section>

      {/* Product table */}
      <section className="overflow-hidden rounded-xl border border-app-border bg-surface">
        {/* Filters */}
        <div className="space-y-4 border-b border-app-border p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-app-text">All Products</h2>
              <p className="mt-1 text-xs text-app-muted">
                Search, filter, and review your product catalog.
              </p>
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-2 self-start text-sm font-medium text-accent hover:opacity-80"
              >
                <FiRefreshCw size={14} />
                Reset filters
              </button>
            )}
          </div>

          <div className="grid gap-3 lg:grid-cols-[1fr_200px]">
            {/* Search */}
            <div className="relative">
              <FiSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-app-muted"
                size={17}
              />

              <input
                type="search"
                placeholder="Search by product name or category..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-lg border border-app-border bg-surface px-4 py-2.5 pl-10 text-sm text-app-text outline-none transition placeholder:text-app-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>

            {/* Status filter */}
            <select
              value={selectedStatus}
              onChange={(event) => {
                setSelectedStatus(event.target.value as ProductStatus | "all");
                setPage(1);
              }}
              className="rounded-lg border border-app-border bg-surface px-3 py-2.5 text-sm text-app-text outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            >
              <option value="all">All statuses</option>
              <option value="draft">Pending review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-xs text-app-muted">
              Showing{" "}
              <span className="font-semibold text-app-text">
                {products.length}
              </span>{" "}
              of {pagination?.totalProducts ?? 0} products
            </p>

            <div className="flex items-center gap-1.5 text-xs text-app-muted">
              <FiFilter size={13} />
              Filters
            </div>
          </div>
        </div>

        {/* Product table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-surface-muted text-xs uppercase tracking-wider text-app-muted">
              <tr>
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">AI Status</th>
                <th className="px-6 py-4 font-semibold">Last Updated</th>
                <th className="px-6 py-4 font-semibold">Edit</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-app-border">
              {products.map((product) => {
                const status = statusConfig[product.status];
                const StatusIcon = status.icon;

                return (
                  <tr
                    key={product._id}
                    className="transition-colors hover:bg-surface-muted"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                          <FiPackage size={18} />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-app-text">
                            {product.name}
                          </p>
                          <p className="mt-1 text-xs text-app-muted">
                            ID: {product._id.slice(-8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-app-muted">
                      {product.category}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                      >
                        <StatusIcon size={13} />
                        {status.label}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-app-muted">
                      {formatDate(product.updatedAt)}
                    </td>

                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/products/${product._id}/edit`)
                        }
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}

              {/* Loading state */}
              {isLoading && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <div className="flex items-center justify-center gap-2 text-sm text-app-muted">
                      <FiRefreshCw className="animate-spin" size={17} />
                      Loading products...
                    </div>
                  </td>
                </tr>
              )}

              {/* Error state */}
              {!isLoading && error && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <p className="text-sm font-semibold text-red-600">
                      Failed to load products
                    </p>
                    <p className="mt-2 text-xs text-app-muted">{error}</p>
                    <button
                      onClick={() => setRetryCount((current) => current + 1)}
                      className="mt-4 text-sm font-medium text-accent hover:underline"
                    >
                      Try again
                    </button>
                  </td>
                </tr>
              )}

              {/* Empty state */}
              {!isLoading && !error && products.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                      {hasActiveFilters ? (
                        <FiSearch size={21} />
                      ) : (
                        <FiPackage size={21} />
                      )}
                    </div>

                    <p className="text-sm font-semibold text-app-text">
                      No products found
                    </p>

                    <p className="mt-1 text-xs text-app-muted">
                      Try adjusting your search or filter criteria.
                    </p>

                    {hasActiveFilters && (
                      <button
                        onClick={resetFilters}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:opacity-80"
                      >
                        <FiX size={14} />
                        Clear filters
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!isLoading && !error && pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-app-border px-5 py-4">
            <p className="text-xs text-app-muted">
              Page {pagination.currentPage} of {pagination.totalPages}
            </p>

            <div className="flex gap-2">
              <button
                disabled={!pagination.hasPreviousPage}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-app-border px-3 py-2 text-sm text-app-text disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={!pagination.hasNextPage}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-app-border px-3 py-2 text-sm text-app-text disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default ProductsPage;
