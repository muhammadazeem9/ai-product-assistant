import { NavLink, Outlet } from "react-router-dom";
import {
  FiGrid,
  FiPackage,
  FiShoppingBag,
  FiSettings,
  FiClock,
  FiLogOut,
  FiBell,
  FiUser,
  FiSun,
  FiMoon,
  FiDroplet,
} from "react-icons/fi";
import { useTheme } from "../context/themeContext";

const navigation = [
  { name: "Overview", path: "/dashboard", icon: FiGrid },
  { name: "Products", path: "/products", icon: FiPackage },
  { name: "Store Connections", path: "/stores", icon: FiShoppingBag },
  { name: "Generation History", path: "/history", icon: FiClock },
  { name: "Settings", path: "/settings", icon: FiSettings },
];

function DashboardLayout() {
  const { theme, accent, toggleTheme, setAccent } = useTheme();

  const accents = [
    { name: "Blue", value: "blue", color: "#2563eb" },
    { name: "Violet", value: "violet", color: "#7c3aed" },
    { name: "Emerald", value: "emerald", color: "#059669" },
    { name: "Indigo", value: "indigo", color: "#4f46e5" },
  ] as const;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center border-b border-slate-200 px-6">
          <h1 className="text-xl font-bold tracking-tight">
            AI<span className="text-blue-600">Pilot</span>
          </h1>
        </div>

        <div className="flex-1 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-slate-200 p-4">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-100">
            <FiLogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>

      <div className="ml-64 min-h-screen">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-end gap-5 border-b border-app-border bg-surface px-8">
          {/* Accent color selector */}
          <div className="flex items-center gap-2">
            <FiDroplet className="text-app-muted" size={17} />

            {accents.map((item) => (
              <button
                key={item.value}
                type="button"
                title={`${item.name} accent`}
                aria-label={`Select ${item.name} accent`}
                aria-pressed={accent === item.value}
                onClick={() => setAccent(item.value)}
                className={`h-5 w-5 rounded-full transition ${
                  accent === item.value
                    ? "ring-2 ring-accent ring-offset-2 ring-offset-surface"
                    : "hover:scale-110"
                }`}
                style={{ backgroundColor: item.color }}
              />
            ))}
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="rounded-lg p-2 text-app-muted transition hover:bg-surface-muted hover:text-app-text"
          >
            {theme === "light" ? <FiMoon size={19} /> : <FiSun size={19} />}
          </button>

          <button
            type="button"
            className="text-app-muted transition hover:text-app-text"
            aria-label="Notifications"
          >
            <FiBell size={20} />
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent">
              <FiUser size={18} />
            </div>
            <span className="text-sm font-medium text-app-text">Admin</span>
          </div>
        </header>

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
