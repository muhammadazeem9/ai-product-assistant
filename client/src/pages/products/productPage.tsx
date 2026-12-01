import { useMemo, useState } from "react";
import { FiSearch, FiPackage, FiExternalLink } from "react-icons/fi";

type ProductStatus = "Optimized" | "Needs review" | "Not generated";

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
    status: "Optimized",
    updatedAt: "Nov 28, 2026",
  },
  {
    id: 2,
    name: "Premium Leather Wallet",
    sku: "WL-002",
    store: "My Shopify Store",
    platform: "Shopify",
    status: "Needs review",
    updatedAt: "Nov 27, 2026",
  },
  {
    id: 3,
    name: "Smart LED Desk Lamp",
    sku: "DL-003",
    store: "My WooCommerce Store",
    platform: "WooCommerce",
    status: "Not generated",
    updatedAt: "Nov 26, 2026",
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    sku: "CH-004",
    store: "My Shopify Store",
    platform: "Shopify",
    status: "Optimized",
    updatedAt: "Nov 25, 2026",
  },
];

const statusStyles: Record<ProductStatus, string> = {
  Optimized:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
  "Needs review":
    "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  "Not generated":
    "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedStore, setSelectedStore] = useState("All stores");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());

      const matchesStore =
        selectedStore === "All stores" || product.platform === selectedStore;

      const matchesStatus =
        selectedStatus === "All statuses" || product.status === selectedStatus;

      return matchesSearch && matchesStore && matchesStatus;
    });
  }, [search, selectedStore, selectedStatus]);

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-app-text">
            Products
          </h1>
          <p className="mt-1 text-sm text-app-muted">
            Manage products from your connected e-commerce stores.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-app-border bg-surface px-3 py-2 text-sm text-app-muted">
          <FiPackage size={17} className="text-accent" />
          {filteredProducts.length} products
        </div>
      </div>

      {/* Products section */}
      <section className="overflow-hidden rounded-xl border border-app-border bg-surface">
        {/* Filters */}
        <div className="flex flex-col gap-3 border-b border-app-border p-5 lg:flex-row">
          {/* Search */}
          <div className="relative flex-1">
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-app-muted"
              size={18}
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
            <option>All stores</option>
            <option>WooCommerce</option>
            <option>Shopify</option>
          </select>

          {/* Status filter */}
          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            className="rounded-lg border border-app-border bg-surface px-3 py-2.5 text-sm text-app-text outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          >
            <option>All statuses</option>
            <option>Optimized</option>
            <option>Needs review</option>
            <option>Not generated</option>
          </select>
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
              </tr>
            </thead>

            <tbody className="divide-y divide-app-border">
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="transition-colors hover:bg-surface-muted"
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-app-text">
                      {product.name}
                    </p>
                    <p className="mt-1 text-xs text-app-muted">
                      SKU: {product.sku}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-app-muted">
                    {product.store}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[product.status]}`}
                    >
                      {product.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-app-muted">
                    {product.updatedAt}
                  </td>

                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5 text-sm text-app-muted">
                      {product.platform}
                      <FiExternalLink size={13} />
                    </span>
                  </td>
                </tr>
              ))}

              {/* Empty state */}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <FiPackage size={22} />
                    </div>

                    <p className="text-sm font-medium text-app-text">
                      No products found
                    </p>

                    <p className="mt-1 text-xs text-app-muted">
                      Try changing your search or filters.
                    </p>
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
