import { useMemo, useState } from "react";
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
} from "react-icons/fi";

type ProductStatus = "draft" | "approved" | "rejected";

type Product = {
  id: number;
  name: string;
  sku: string;
  store: string;
  platform: "WooCommerce" | "Shopify";
  status: ProductStatus;
  updatedAt: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Keyboard",
    sku: "KB-001",
    store: "My WooCommerce Store",
    platform: "WooCommerce",
    status: "draft",
    updatedAt: "Nov 28, 2026",
  },
  {
    id: 2,
    name: "Premium Leather Wallet",
    sku: "WL-002",
    store: "My Shopify Store",
    platform: "Shopify",
    status: "approved",
    updatedAt: "Nov 27, 2026",
  },
  {
    id: 3,
    name: "Smart LED Desk Lamp",
    sku: "DL-003",
    store: "My WooCommerce Store",
    platform: "WooCommerce",
    status: "rejected",
    updatedAt: "Nov 26, 2026",
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    sku: "CH-004",
    store: "My Shopify Store",
    platform: "Shopify",
    status: "approved",
    updatedAt: "Nov 25, 2026",
  },
];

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

function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedStore, setSelectedStore] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const navigate = useNavigate();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchTerm = search.trim().toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm) ||
        product.sku.toLowerCase().includes(searchTerm);

      const matchesStore =
        selectedStore === "all" || product.platform === selectedStore;

      const matchesStatus =
        selectedStatus === "all" || product.status === selectedStatus;

      return matchesSearch && matchesStore && matchesStatus;
    });
  }, [search, selectedStore, selectedStatus]);

  const draftCount = products.filter(
    (product) => product.status === "draft",
  ).length;

  const approvedCount = products.filter(
    (product) => product.status === "approved",
  ).length;

  const rejectedCount = products.filter(
    (product) => product.status === "rejected",
  ).length;

  const hasActiveFilters =
    search.trim() !== "" || selectedStore !== "all" || selectedStatus !== "all";

  const resetFilters = () => {
    setSearch("");
    setSelectedStore("all");
    setSelectedStatus("all");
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

        <div className="flex items-center gap-2 rounded-lg border border-app-border bg-surface px-4 py-2.5">
          <FiPackage size={17} className="text-accent" />
          <span className="text-sm font-medium text-app-text">
            {products.length} Products
          </span>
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
          <p className="mt-1 text-xs text-app-muted">
            Products awaiting approval
          </p>
        </div>

        <div className="rounded-xl border border-app-border bg-surface p-5">
          <div className="flex items-center gap-2 text-emerald-600">
            <FiCheckCircle size={18} />
            <span className="text-sm font-medium">Approved</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-app-text">
            {approvedCount}
          </p>
          <p className="mt-1 text-xs text-app-muted">
            Approved product content
          </p>
        </div>

        <div className="rounded-xl border border-app-border bg-surface p-5">
          <div className="flex items-center gap-2 text-red-600">
            <FiXCircle size={18} />
            <span className="text-sm font-medium">Rejected</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-app-text">
            {rejectedCount}
          </p>
          <p className="mt-1 text-xs text-app-muted">
            Products needing changes
          </p>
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

          <div className="grid gap-3 lg:grid-cols-[1fr_200px_200px]">
            {/* Search */}
            <div className="relative">
              <FiSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-app-muted"
                size={17}
              />

              <input
                type="search"
                placeholder="Search by product name or SKU..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full rounded-lg border border-app-border bg-surface px-4 py-2.5 pl-10 text-sm text-app-text outline-none transition placeholder:text-app-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>

            {/* Store filter */}
            <select
              value={selectedStore}
              onChange={(event) => setSelectedStore(event.target.value)}
              className="rounded-lg border border-app-border bg-surface px-3 py-2.5 text-sm text-app-text outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            >
              <option value="all">All stores</option>
              <option value="WooCommerce">WooCommerce</option>
              <option value="Shopify">Shopify</option>
            </select>

            {/* Status filter */}
            <select
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value)}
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
                {filteredProducts.length}
              </span>{" "}
              of {products.length} products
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
                <th className="px-6 py-4 font-semibold">Store</th>
                <th className="px-6 py-4 font-semibold">AI Status</th>
                <th className="px-6 py-4 font-semibold">Last Updated</th>
                <th className="px-6 py-4 font-semibold">Platform</th>
                <th className="px-6 py-4 font-semibold">Edit</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-app-border">
              {filteredProducts.map((product) => {
                const status = statusConfig[product.status];
                const StatusIcon = status.icon;

                return (
                  <tr
                    key={product.id}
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
                            SKU: {product.sku}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-app-muted">
                      {product.store}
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
                      {product.updatedAt}
                    </td>

                    <td className="px-6 py-4">
                      <span className="text-sm text-app-muted">
                        {product.platform}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/products/${product.id}/edit`)}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}

              {/* Empty state */}
              {filteredProducts.length === 0 && (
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
      </section>
    </div>
  );
}

export default ProductsPage;
