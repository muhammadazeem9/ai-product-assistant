import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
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
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      setLogoutError("");

      await logout();

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      setLogoutError("Unable to sign out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  const { theme, accent, toggleTheme, setAccent } = useTheme();

  const accents = [
    { name: "Blue", value: "blue", color: "#2563eb" },
    { name: "Purple", value: "purple", color: "#9333ea" },
    { name: "Emerald", value: "emerald", color: "#059669" },
    { name: "Rose", value: "rose", color: "#e11d48" },
  ] as const;

  return (
    <div className="min-h-screen bg-app-bg text-app-text">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-app-border bg-surface">
        <div className="flex h-16 items-center border-b border-app-border px-6">
          <h1 className="text-xl font-bold tracking-tight">
            AI<span className="text-accent">Pilot</span>
          </h1>
        </div>

        <div className="flex-1 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-app-muted">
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
                        ? "bg-accent-soft text-accent"
                        : "text-app-muted hover:bg-surface-muted hover:text-app-text"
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

        <div className="border-t border-app-border p-4">
          <div className="border-t border-app-border p-4">
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-app-muted hover:bg-surface-muted disabled:opacity-50"
            >
              <FiLogOut size={18} />
              {isLoggingOut ? "Signing out..." : "Sign out"}
            </button>

            {logoutError && (
              <p className="mt-2 px-3 text-xs text-red-500">{logoutError}</p>
            )}
          </div>
        </div>
      </aside>

      <div className="ml-64 min-h-screen">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-end gap-5 border-b border-app-border bg-surface px-8">
          {/* Accent color selector */}
          <div className="relative group flex items-center">
            <button
              type="button"
              title="Choose accent color"
              aria-label="Choose accent color"
              className="rounded-lg p-2 text-app-muted transition hover:bg-surface-muted hover:text-accent"
            >
              <FiDroplet size={19} />
            </button>

            {/* Color options */}
            <div className="absolute right-0 top-full z-50 hidden pt-3 group-hover:block group-focus-within:block">
              <div className="flex items-center gap-3 rounded-xl border border-app-border bg-surface p-3 shadow-lg">
                {accents.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    title={item.name}
                    aria-label={`Select ${item.name} accent`}
                    aria-pressed={accent === item.value}
                    onClick={() => setAccent(item.value)}
                    className={`h-6 w-6 rounded-full transition hover:scale-125 ${
                      accent === item.value
                        ? "ring-2 ring-accent ring-offset-2 ring-offset-surface"
                        : ""
                    }`}
                    style={{ backgroundColor: item.color }}
                  />
                ))}
              </div>
            </div>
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
            <span className="text-sm font-medium text-app-text">
              {user?.name || user?.email || "Admin"}
            </span>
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
