import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiPackage,
  FiZap,
  FiClock,
  FiArrowUpRight,
  FiCheckCircle,
  FiTrendingUp,
  FiPlus,
  FiActivity,
  FiRefreshCw,
  FiXCircle,
} from "react-icons/fi";

import {
  dashboardService,
  type DashboardStats,
  type DashboardRecentProduct,
} from "../../services/integrations/dashboardService";
import GenerationAnalytics from "../../components/dashboard/generationAnalytics";

function DashboardPage() {
  const navigate = useNavigate();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchDashboardStats = async () => {
      try {
        setIsLoading(true);
        setError("");

        const data = await dashboardService.getStats();

        if (isMounted) {
          setStats(data);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Unable to load dashboard statistics.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchDashboardStats();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  const totalProducts = stats?.totalProducts ?? 0;
  const approvedProducts = stats?.approvedProducts ?? 0;
  const draftProducts = stats?.draftProducts ?? 0;
  const rejectedProducts = stats?.rejectedProducts ?? 0;

  const getPercentage = (count: number) => {
    if (!totalProducts) return 0;

    return Math.round((count / totalProducts) * 100);
  };

  const statCards = [
    {
      title: "Total Products",
      value: totalProducts,
      description: "Products in your database",
      icon: FiPackage,
    },
    {
      title: "Pending Reviews",
      value: draftProducts,
      description: "Requires your attention",
      icon: FiClock,
    },
    {
      title: "Approved Products",
      value: approvedProducts,
      description: "Successfully approved",
      icon: FiCheckCircle,
    },
    {
      title: "Rejected Products",
      value: rejectedProducts,
      description: "Rejected products",
      icon: FiXCircle,
    },
  ];

  const weeklyActivity = stats?.weeklyActivity ?? [];

  const maxActivity = Math.max(...weeklyActivity.map((item) => item.count), 1);

  const getProductStatus = (status: DashboardRecentProduct["status"]) => {
    switch (status) {
      case "approved":
        return {
          label: "Approved",
          className: "text-emerald-600",
          icon: FiCheckCircle,
        };

      case "rejected":
        return {
          label: "Rejected",
          className: "text-red-600",
          icon: FiXCircle,
        };

      default:
        return {
          label: "Pending review",
          className: "text-amber-600",
          icon: FiClock,
        };
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <div className="text-center">
          <FiRefreshCw className="mx-auto animate-spin text-accent" size={28} />
          <p className="mt-3 text-sm text-app-muted">
            Loading dashboard statistics...
          </p>
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="rounded-xl border border-app-border bg-surface p-8 text-center">
        <p className="font-medium text-app-text">
          {error || "Dashboard data is unavailable."}
        </p>

        <button
          onClick={() => setRetryCount((current) => current + 1)}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          <FiRefreshCw size={15} />
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-app-text">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-app-muted">
            Track your products, AI generations, and review performance.
          </p>
        </div>

        <button
          onClick={() => navigate("/products")}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          <FiPlus size={17} />
          Manage Products
        </button>
      </section>

      {/* KPI cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.title}
              className="rounded-xl border border-app-border bg-surface p-5 transition-colors"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-app-muted">
                  {stat.title}
                </p>

                <div className="rounded-lg bg-accent-soft p-2.5 text-accent">
                  <Icon size={19} />
                </div>
              </div>

              <div className="mt-5">
                <h2 className="text-3xl font-bold tracking-tight text-app-text">
                  {stat.value}
                </h2>

                <div className="mt-2 flex items-center gap-1.5">
                  <FiTrendingUp size={13} className="text-emerald-600" />
                  <span className="text-xs text-app-muted">
                    {stat.description}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Analytics and summary */}
      <section className="grid gap-5 xl:grid-cols-3">
        {/* Weekly activity chart */}
        <article className="rounded-xl border border-app-border bg-surface p-5 xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-semibold text-app-text">
                Product Creation Activity
              </h2>
              <p className="mt-1 text-sm text-app-muted">
                Products created over the last 7 days.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-app-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              Products created
            </div>
          </div>

          {weeklyActivity.length > 0 ? (
            <div className="mt-8 flex h-52 items-end justify-between gap-3 border-b border-app-border px-2">
              {weeklyActivity.map((item) => (
                <div
                  key={item.date}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <div className="flex h-full w-full items-end justify-center">
                    <div
                      title={`${item.count} products`}
                      className="w-full max-w-10 rounded-t-md bg-accent opacity-80 transition-all hover:opacity-100"
                      style={{
                        height: `${
                          item.count === 0
                            ? 0
                            : Math.max((item.count / maxActivity) * 100, 4)
                        }%`,
                      }}
                    />
                  </div>

                  <span className="pb-2 text-xs text-app-muted">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-app-muted">
              No product creation activity available.
            </p>
          )}
        </article>

        {/* Product summary */}
        <article className="rounded-xl border border-app-border bg-surface p-5">
          <div className="flex items-center gap-2">
            <FiActivity className="text-accent" size={19} />
            <h2 className="font-semibold text-app-text">Product Overview</h2>
          </div>

          <p className="mt-1 text-sm text-app-muted">
            Current product review status.
          </p>

          <div className="mt-7 space-y-6">
            {[
              {
                label: "Approved",
                count: approvedProducts,
                color: "bg-emerald-500",
              },
              {
                label: "Pending review",
                count: draftProducts,
                color: "bg-amber-500",
              },
              {
                label: "Rejected",
                count: rejectedProducts,
                color: "bg-red-500",
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-app-muted">{item.label}</span>
                  <span className="font-medium text-app-text">
                    {item.count} ({getPercentage(item.count)}%)
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${getPercentage(item.count)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/products")}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg border border-app-border px-4 py-2.5 text-sm font-medium text-app-text transition hover:bg-surface-muted"
          >
            View Products
            <FiArrowUpRight size={15} />
          </button>
        </article>
      </section>

      {/* Recent products */}
      <section className="overflow-hidden rounded-xl border border-app-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-app-border px-5 py-5 sm:px-6">
          <div>
            <h2 className="font-semibold text-app-text">Recent Products</h2>
            <p className="mt-1 text-sm text-app-muted">
              Your five latest products.
            </p>
          </div>

          <button
            onClick={() => navigate("/products")}
            className="flex items-center gap-2 text-sm font-medium text-accent transition hover:opacity-80"
          >
            View products
            <FiArrowUpRight size={16} />
          </button>
        </div>

        <div className="divide-y divide-app-border">
          {stats.recentProducts.length > 0 ? (
            stats.recentProducts.map((product) => {
              const status = getProductStatus(product.status);
              const StatusIcon = status.icon;

              return (
                <button
                  key={product._id}
                  onClick={() => navigate(`/products/${product._id}/edit`)}
                  className="flex w-full flex-col gap-3 px-5 py-4 text-left transition-colors hover:bg-surface-muted sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium text-app-text">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xs text-app-muted">
                      {product.category}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${status.className}`}
                    >
                      <StatusIcon size={14} />
                      {status.label}
                    </span>

                    <span className="text-xs text-app-muted">
                      {formatDate(product.createdAt)}
                    </span>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="px-5 py-12 text-center text-sm text-app-muted">
              No products found. Generate your first product to get started.
            </div>
          )}
        </div>
      </section>

      {/* Quick action */}
      <section className="flex flex-col justify-between gap-5 rounded-xl border border-accent/20 bg-accent-soft p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-accent/10 p-3 text-accent">
            <FiZap size={23} />
          </div>

          <div>
            <h2 className="font-semibold text-app-text">
              Ready to optimize another product?
            </h2>
            <p className="mt-1 max-w-xl text-sm text-app-muted">
              Generate SEO-friendly product descriptions, keywords, and metadata
              with your AI product assistant.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/generate-product")}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          <FiPlus size={17} />
          Generate Product
        </button>
      </section>
      <GenerationAnalytics />
    </div>
  );
}

export default DashboardPage;
