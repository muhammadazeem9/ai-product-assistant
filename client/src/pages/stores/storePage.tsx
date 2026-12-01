import { useState } from "react";
import {
  FiPlus,
  FiShoppingBag,
  FiExternalLink,
  FiSettings,
  FiTrash2,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

type StoreStatus = "connected" | "disconnected" | "error";

type Store = {
  id: number;
  name: string;
  platform: string;
  domain: string;
  status: StoreStatus;
  productsSynced: number;
  lastSync: string;
};

const initialStores: Store[] = [
  {
    id: 1,
    name: "My Shopify Store",
    platform: "Shopify",
    domain: "mystore.myshopify.com",
    status: "connected",
    productsSynced: 124,
    lastSync: "Today, 10:30 AM",
  },
  {
    id: 2,
    name: "Fashion WooCommerce",
    platform: "WooCommerce",
    domain: "fashion.example.com",
    status: "connected",
    productsSynced: 86,
    lastSync: "Yesterday, 04:15 PM",
  },
  {
    id: 3,
    name: "Electronics Store",
    platform: "WooCommerce",
    domain: "electronics.example.com",
    status: "error",
    productsSynced: 0,
    lastSync: "Connection failed",
  },
];

export default function StorePage() {
  const [stores, setStores] = useState(initialStores);
  const [notice, setNotice] = useState("");

  const connectedCount = stores.filter(
    (store) => store.status === "connected",
  ).length;

  const handleConnect = () => {
    setNotice(
      "Store connection setup will be available when platform integrations are implemented.",
    );
  };

  const handleRemove = (id: number) => {
    setStores((currentStores) =>
      currentStores.filter((store) => store.id !== id),
    );
    setNotice("Store removed from this demo view.");
  };

  const getStatus = (status: StoreStatus) => {
    if (status === "connected") {
      return {
        label: "Connected",
        icon: <FiCheckCircle />,
        className: "bg-green-500/10 text-green-600",
      };
    }

    if (status === "error") {
      return {
        label: "Connection error",
        icon: <FiAlertCircle />,
        className: "bg-red-500/10 text-red-500",
      };
    }

    return {
      label: "Disconnected",
      icon: <FiAlertCircle />,
      className: "bg-gray-500/10 text-gray-500",
    };
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Store Connections
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your e-commerce platforms and product publishing connections.
          </p>
        </div>

        <button
          onClick={handleConnect}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <FiPlus />
          Connect Store
        </button>
      </div>

      {notice && (
        <div className="flex items-start justify-between gap-3 rounded-lg border border-border bg-card p-4 text-sm text-foreground">
          <p>{notice}</p>
          <button
            onClick={() => setNotice("")}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total stores</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground">
            {stores.length}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Connected stores</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {connectedCount}
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Products synced</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground">
            {stores.reduce((total, store) => total + store.productsSynced, 0)}
          </h2>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Your stores</h2>
          <p className="text-sm text-muted-foreground">
            View and manage your connected platforms.
          </p>
        </div>

        {stores.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center">
            <FiShoppingBag className="mx-auto text-3xl text-muted-foreground" />
            <h3 className="mt-4 font-semibold text-foreground">
              No stores connected
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Connect an e-commerce store to manage product publishing.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {stores.map((store) => {
              const status = getStatus(store.status);

              return (
                <div
                  key={store.id}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
                        <FiShoppingBag />
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground">
                          {store.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {store.platform}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                    >
                      {status.icon}
                      {status.label}
                    </span>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-border pt-4">
                    <div className="flex justify-between gap-3 text-sm">
                      <span className="text-muted-foreground">
                        Store domain
                      </span>
                      <span className="max-w-[60%] truncate text-right text-foreground">
                        {store.domain}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Products synced
                      </span>
                      <span className="font-medium text-foreground">
                        {store.productsSynced}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3 text-sm">
                      <span className="text-muted-foreground">Last sync</span>
                      <span className="text-right text-foreground">
                        {store.lastSync}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <button
                      onClick={handleConnect}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      <FiSettings />
                      Manage
                    </button>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleConnect}
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                      >
                        <FiExternalLink />
                        View
                      </button>

                      <button
                        onClick={() => handleRemove(store.id)}
                        className="inline-flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600"
                      >
                        <FiTrash2 />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
