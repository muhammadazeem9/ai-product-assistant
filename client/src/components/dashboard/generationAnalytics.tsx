import { useEffect, useState } from "react";
import {
  FiActivity,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiRefreshCw,
} from "react-icons/fi";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import {
  getGenerationAnalytics,
  type GenerationAnalyticsData,
} from "../../services/integrations/generationAnalyticsService";

export default function GenerationAnalytics() {
  const [analytics, setAnalytics] = useState<GenerationAnalyticsData | null>(
    null,
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getGenerationAnalytics();
      setAnalytics(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load generation analytics.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const loadAnalytics = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getGenerationAnalytics();

        if (active) {
          setAnalytics(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load generation analytics.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadAnalytics();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="rounded-xl border border-border bg-card p-8">
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <FiRefreshCw className="animate-spin" />
          Loading AI generation analytics...
        </div>
      </section>
    );
  }

  if (error || !analytics) {
    return (
      <section className="rounded-xl border border-border bg-card p-6">
        <p className="font-medium text-foreground">
          Unable to load AI generation analytics
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          {error || "No analytics data available."}
        </p>

        <button
          type="button"
          onClick={fetchAnalytics}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          <FiRefreshCw />
          Retry
        </button>
      </section>
    );
  }

  const { overview, dailyTrends, topCategories } = analytics;

  const statCards = [
    {
      label: "Total generations",
      value: overview.total,
      icon: <FiActivity />,
      color: "text-primary",
    },
    {
      label: "Successful",
      value: overview.successful,
      icon: <FiCheckCircle />,
      color: "text-green-600",
    },
    {
      label: "Failed",
      value: overview.failed,
      icon: <FiXCircle />,
      color: "text-red-500",
    },
    {
      label: "Pending",
      value: overview.pending,
      icon: <FiClock />,
      color: "text-amber-600",
    },
  ];

  const chartData = dailyTrends.map((item) => ({
    ...item,
    displayDate: new Date(`${item.date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
  }));

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">
          AI Generation Analytics
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Monitor AI content generation performance and usage.
        </p>
      </div>

      {/* Overview cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{card.label}</p>

              <span className={`text-xl ${card.color}`}>{card.icon}</span>
            </div>

            <h3 className="mt-3 text-3xl font-bold text-foreground">
              {card.value}
            </h3>
          </div>
        ))}
      </div>

      {/* Performance metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Success rate</p>

          <h3 className="mt-2 text-2xl font-bold text-green-600">
            {overview.successRate}%
          </h3>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Failure rate</p>

          <h3 className="mt-2 text-2xl font-bold text-red-500">
            {overview.failureRate}%
          </h3>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Average generation time
          </p>

          <h3 className="mt-2 text-2xl font-bold text-foreground">
            {(overview.averageDuration / 1000).toFixed(2)}s
          </h3>
        </div>
      </div>

      {/* Daily generation chart */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-6">
          <h3 className="font-semibold text-foreground">
            Daily generation trends
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Successful and failed attempts over the last 7 days.
          </p>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="var(--app-border)"
              />

              <XAxis
                dataKey="displayDate"
                tick={{ fill: "var(--app-muted)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fill: "var(--app-muted)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--app-border)",
                  borderRadius: "10px",
                  color: "var(--app-text)",
                }}
              />

              <Legend />

              <Bar
                dataKey="successful"
                name="Successful"
                fill="#16a34a"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="failed"
                name="Failed"
                fill="#ef4444"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top categories */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-6">
          <h3 className="font-semibold text-foreground">
            Top product categories
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Categories with the highest number of AI generation attempts.
          </p>
        </div>

        {topCategories.length > 0 ? (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topCategories}
                layout="vertical"
                margin={{ left: 12, right: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="var(--app-border)"
                />

                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fill: "var(--app-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  type="category"
                  dataKey="category"
                  width={110}
                  tick={{ fill: "var(--app-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--app-border)",
                    borderRadius: "10px",
                    color: "var(--app-text)",
                  }}
                />

                <Bar
                  dataKey="total"
                  name="Generations"
                  fill="var(--accent)"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No category data available yet.
          </p>
        )}
      </div>
    </section>
  );
}
