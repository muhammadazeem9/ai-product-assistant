import {
  FiShoppingBag,
  FiPackage,
  FiZap,
  FiClock,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";

const stats = [
  {
    title: "Connected Stores",
    value: "02",
    description: "Stores connected",
    icon: FiShoppingBag,
  },
  {
    title: "Total Products",
    value: "248",
    description: "Across connected stores",
    icon: FiPackage,
  },
  {
    title: "AI Generations",
    value: "128",
    description: "Content generated",
    icon: FiZap,
  },
  {
    title: "Pending Reviews",
    value: "12",
    description: "Awaiting approval",
    icon: FiClock,
  },
];

const activities = [
  {
    product: "Wireless Bluetooth Keyboard",
    store: "My WooCommerce Store",
    action: "Content generated",
    time: "10 minutes ago",
    status: "Ready for review",
  },
  {
    product: "Premium Leather Wallet",
    store: "My Shopify Store",
    action: "SEO content updated",
    time: "2 hours ago",
    status: "Approved",
  },
  {
    product: "Smart LED Desk Lamp",
    store: "My WooCommerce Store",
    action: "Content generated",
    time: "Yesterday",
    status: "Ready for review",
  },
];

function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Monitor your stores and AI-powered product content.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Icon size={19} />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>

              <p className="mt-1 text-xs text-slate-500">{stat.description}</p>
            </div>
          );
        })}
      </div>

      {/* Recent activity */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="font-semibold text-slate-900">Recent Activity</h2>
            <p className="mt-1 text-sm text-slate-500">
              Your latest product content operations.
            </p>
          </div>

          <button className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700">
            View all
            <FiArrowUpRight size={16} />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {activities.map((activity) => (
            <div
              key={activity.product}
              className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="text-sm font-medium text-slate-900">
                  {activity.product}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  {activity.store} · {activity.action}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span
                  className={`flex items-center gap-1.5 text-xs font-medium ${
                    activity.status === "Approved"
                      ? "text-emerald-600"
                      : "text-amber-600"
                  }`}
                >
                  {activity.status === "Approved" ? (
                    <FiCheckCircle size={14} />
                  ) : (
                    <FiClock size={14} />
                  )}
                  {activity.status}
                </span>

                <span className="text-xs text-slate-400">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Getting started */}
      <section className="rounded-xl border border-blue-100 bg-blue-50/60 p-6">
        <div className="flex items-start gap-4">
          <div className="rounded-lg bg-blue-100 p-3 text-blue-700">
            <FiZap size={22} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Ready to optimize your products?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Connect your e-commerce store to start generating
              platform-specific product content with AI.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
