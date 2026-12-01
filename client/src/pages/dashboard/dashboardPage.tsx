import { useNavigate } from "react-router-dom";
import {
  FiShoppingBag,
  FiPackage,
  FiZap,
  FiClock,
  FiArrowUpRight,
  FiCheckCircle,
  FiTrendingUp,
  FiPlus,
  FiActivity,
} from "react-icons/fi";

const stats = [
  {
    title: "Connected Stores",
    value: "02",
    change: "+1 this month",
    icon: FiShoppingBag,
  },
  {
    title: "Total Products",
    value: "248",
    change: "+18 this month",
    icon: FiPackage,
  },
  {
    title: "AI Generations",
    value: "128",
    change: "+24 this week",
    icon: FiZap,
  },
  {
    title: "Pending Reviews",
    value: "12",
    change: "Requires attention",
    icon: FiClock,
  },
];

const weeklyActivity = [
  { day: "Mon", value: 35 },
  { day: "Tue", value: 58 },
  { day: "Wed", value: 42 },
  { day: "Thu", value: 78 },
  { day: "Fri", value: 55 },
  { day: "Sat", value: 90 },
  { day: "Sun", value: 65 },
];

const activities = [
  {
    id: 1,
    product: "Wireless Bluetooth Keyboard",
    store: "WooCommerce Store",
    action: "AI content generated",
    time: "10 minutes ago",
    status: "Pending review",
  },
  {
    id: 2,
    product: "Premium Leather Wallet",
    store: "Shopify Store",
    action: "SEO content updated",
    time: "2 hours ago",
    status: "Approved",
  },
  {
    id: 3,
    product: "Smart LED Desk Lamp",
    store: "WooCommerce Store",
    action: "AI content generated",
    time: "Yesterday",
    status: "Pending review",
  },
  {
    id: 4,
    product: "Wireless Gaming Mouse",
    store: "Shopify Store",
    action: "Product content approved",
    time: "Yesterday",
    status: "Approved",
  },
];

function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-app-text">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-app-muted">
            Track your products, AI generations, and store performance.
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
        {stats.map((stat) => {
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
                  <span className="text-xs text-app-muted">{stat.change}</span>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Analytics and summary */}
      <section className="grid gap-5 xl:grid-cols-3">
        {/* Weekly chart */}
        <article className="rounded-xl border border-app-border bg-surface p-5 xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-semibold text-app-text">
                AI Generation Activity
              </h2>
              <p className="mt-1 text-sm text-app-muted">
                Your generation activity over the last 7 days.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-app-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              Generations
            </div>
          </div>

          <div className="mt-8 flex h-52 items-end justify-between gap-3 border-b border-app-border px-2">
            {weeklyActivity.map((item) => (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div className="flex h-full w-full items-end justify-center">
                  <div
                    title={`${item.value} generations`}
                    className="w-full max-w-10 rounded-t-md bg-accent opacity-80 transition-all hover:opacity-100"
                    style={{ height: `${item.value}%` }}
                  />
                </div>

                <span className="pb-2 text-xs text-app-muted">{item.day}</span>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-app-muted">
            Sample analytics data — will be connected to backend statistics.
          </p>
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
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-app-muted">Approved</span>
                <span className="font-medium text-app-text">186</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{ width: "75%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-app-muted">Pending review</span>
                <span className="font-medium text-app-text">42</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-amber-500"
                  style={{ width: "17%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-app-muted">Not generated</span>
                <span className="font-medium text-app-text">20</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: "8%" }}
                />
              </div>
            </div>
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

      {/* Recent activity */}
      <section className="overflow-hidden rounded-xl border border-app-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-app-border px-5 py-5 sm:px-6">
          <div>
            <h2 className="font-semibold text-app-text">Recent Activity</h2>
            <p className="mt-1 text-sm text-app-muted">
              Latest product content operations.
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
          {activities.map((activity) => {
            const approved = activity.status === "Approved";

            return (
              <div
                key={activity.id}
                className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-surface-muted sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-medium text-app-text">
                    {activity.product}
                  </h3>

                  <p className="mt-1 text-xs text-app-muted">
                    {activity.store} · {activity.action}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      approved ? "text-emerald-600" : "text-amber-600"
                    }`}
                  >
                    {approved ? (
                      <FiCheckCircle size={14} />
                    ) : (
                      <FiClock size={14} />
                    )}
                    {activity.status}
                  </span>

                  <span className="text-xs text-app-muted">
                    {activity.time}
                  </span>
                </div>
              </div>
            );
          })}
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
          onClick={() => navigate("/products")}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          <FiPlus size={17} />
          Get Started
        </button>
      </section>
    </div>
  );
}

export default DashboardPage;
