import { useMemo, useState } from "react";
import {
  FiSearch,
  FiFileText,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiEye,
} from "react-icons/fi";

type GenerationStatus = "completed" | "pending" | "failed";

type Generation = {
  id: number;
  productName: string;
  category: string;
  platform: string;
  status: GenerationStatus;
  date: string;
};

const initialHistory: Generation[] = [
  {
    id: 1,
    productName: "Wireless Bluetooth Keyboard",
    category: "Electronics",
    platform: "Shopify",
    status: "completed",
    date: "Nov 28, 2026",
  },
  {
    id: 2,
    productName: "Premium Cotton Hoodie",
    category: "Fashion",
    platform: "WooCommerce",
    status: "completed",
    date: "Nov 27, 2026",
  },
  {
    id: 3,
    productName: "Smart Fitness Watch",
    category: "Electronics",
    platform: "Shopify",
    status: "pending",
    date: "Nov 26, 2026",
  },
  {
    id: 4,
    productName: "Leather Office Backpack",
    category: "Accessories",
    platform: "WooCommerce",
    status: "failed",
    date: "Nov 25, 2026",
  },
  {
    id: 5,
    productName: "Minimal Desk Lamp",
    category: "Home",
    platform: "Shopify",
    status: "completed",
    date: "Nov 24, 2026",
  },
];

export default function HistoryPage() {
  const [history] = useState(initialHistory);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const completedCount = history.filter(
    (item) => item.status === "completed",
  ).length;

  const pendingCount = history.filter(
    (item) => item.status === "pending",
  ).length;

  const failedCount = history.filter((item) => item.status === "failed").length;

  const filteredHistory = useMemo(() => {
    return history.filter((item) => {
      const matchesSearch =
        item.productName.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [history, search, statusFilter]);

  const getStatus = (status: GenerationStatus) => {
    switch (status) {
      case "completed":
        return {
          label: "Completed",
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Generation History
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your AI-generated product content and generation results.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total generations</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground">
            {history.length}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Completed</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {completedCount}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Pending</p>
          <h2 className="mt-2 text-3xl font-bold text-amber-600">
            {pendingCount}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Failed</p>
          <h2 className="mt-2 text-3xl font-bold text-red-500">
            {failedCount}
          </h2>
        </div>
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-foreground">
              Generation records
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {filteredHistory.length} records found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm text-foreground outline-none focus:border-primary sm:w-60"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            >
              <option value="all">All statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-background/70 text-muted-foreground">
              <tr>
                <th className="px-5 py-4 font-medium">Product</th>
                <th className="px-5 py-4 font-medium">Category</th>
                <th className="px-5 py-4 font-medium">Platform</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filteredHistory.map((item) => {
                const status = getStatus(item.status);

                return (
                  <tr
                    key={item.id}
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
                      {item.platform}
                    </td>

                    <td className="px-5 py-4 text-muted-foreground">
                      {item.date}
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
                        onClick={() =>
                          alert(`Generation details for ${item.productName}`)
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                      >
                        <FiEye />
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredHistory.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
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
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
