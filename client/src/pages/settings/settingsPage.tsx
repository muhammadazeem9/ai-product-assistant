import { useState } from "react";
import { FiUser, FiSettings, FiCpu, FiBell, FiSave } from "react-icons/fi";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [notice, setNotice] = useState("");

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@example.com",
    role: "Administrator",
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    timezone: "Asia/Karachi",
    defaultTone: "Professional",
    contentLength: "Detailed",
    autoSave: true,
    generationNotifications: true,
    productNotifications: false,
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: <FiUser /> },
    { id: "general", label: "General", icon: <FiSettings /> },
    { id: "ai", label: "AI Preferences", icon: <FiCpu /> },
    { id: "notifications", label: "Notifications", icon: <FiBell /> },
  ];

  const handleSave = () => {
    setNotice("Settings saved in this demo session.");
  };

  const updatePreference = (
    key: keyof typeof preferences,
    value: string | boolean,
  ) => {
    setPreferences((current) => ({
      ...current,
      [key]: value,
    }));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account and application preferences.
        </p>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4 text-sm text-foreground">
          {notice}
          <button
            type="button"
            onClick={() => setNotice("")}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-xl border border-border bg-card p-2">
          <nav className="flex gap-1 overflow-x-auto lg:flex-col">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-background hover:text-foreground"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        <section className="min-w-0 rounded-xl border border-border bg-card p-5 sm:p-7">
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Profile Information
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Manage your administrator account details.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-sm">
                  <span className="font-medium text-foreground">Full name</span>
                  <input
                    value={profile.name}
                    onChange={(event) =>
                      setProfile({ ...profile, name: event.target.value })
                    }
                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none focus:border-primary"
                  />
                </label>

                <label className="space-y-2 text-sm">
                  <span className="font-medium text-foreground">
                    Email address
                  </span>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(event) =>
                      setProfile({ ...profile, email: event.target.value })
                    }
                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none focus:border-primary"
                  />
                </label>

                <label className="space-y-2 text-sm sm:col-span-2">
                  <span className="font-medium text-foreground">Role</span>
                  <input
                    value={profile.role}
                    readOnly
                    className="w-full cursor-not-allowed rounded-lg border border-border bg-background px-3 py-2.5 text-muted-foreground"
                  />
                </label>
              </div>
            </div>
          )}

          {activeTab === "general" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  General Preferences
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Customize your application experience.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-sm">
                  <span className="font-medium text-foreground">Language</span>
                  <select
                    value={preferences.language}
                    onChange={(event) =>
                      updatePreference("language", event.target.value)
                    }
                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground"
                  >
                    <option>English</option>
                    <option>Urdu</option>
                  </select>
                </label>

                <label className="space-y-2 text-sm">
                  <span className="font-medium text-foreground">Timezone</span>
                  <select
                    value={preferences.timezone}
                    onChange={(event) =>
                      updatePreference("timezone", event.target.value)
                    }
                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground"
                  >
                    <option value="Asia/Karachi">Asia/Karachi</option>
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">America/New_York</option>
                    <option value="Europe/London">Europe/London</option>
                  </select>
                </label>
              </div>

              <PreferenceToggle
                label="Auto-save generated content"
                description="Automatically preserve generated content while editing."
                checked={preferences.autoSave}
                onChange={(value) => updatePreference("autoSave", value)}
              />
            </div>
          )}

          {activeTab === "ai" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  AI Generation Preferences
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Set default behavior for AI-generated product content.
                </p>
              </div>

              <label className="block space-y-2 text-sm">
                <span className="font-medium text-foreground">
                  Default writing tone
                </span>
                <select
                  value={preferences.defaultTone}
                  onChange={(event) =>
                    updatePreference("defaultTone", event.target.value)
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground"
                >
                  <option>Professional</option>
                  <option>Persuasive</option>
                  <option>Friendly</option>
                  <option>Luxury</option>
                  <option>Technical</option>
                </select>
              </label>

              <label className="block space-y-2 text-sm">
                <span className="font-medium text-foreground">
                  Default content length
                </span>
                <select
                  value={preferences.contentLength}
                  onChange={(event) =>
                    updatePreference("contentLength", event.target.value)
                  }
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground"
                >
                  <option>Short</option>
                  <option>Standard</option>
                  <option>Detailed</option>
                </select>
              </label>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Notification Preferences
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Choose which application events you want to track.
                </p>
              </div>

              <PreferenceToggle
                label="Generation notifications"
                description="Receive updates when AI content generation finishes."
                checked={preferences.generationNotifications}
                onChange={(value) =>
                  updatePreference("generationNotifications", value)
                }
              />

              <PreferenceToggle
                label="Product notifications"
                description="Receive updates about product approval and publishing."
                checked={preferences.productNotifications}
                onChange={(value) =>
                  updatePreference("productNotifications", value)
                }
              />
            </div>
          )}

          <div className="mt-8 flex justify-end border-t border-border pt-5">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <FiSave />
              Save Changes
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

type PreferenceToggleProps = {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function PreferenceToggle({
  label,
  description,
  checked,
  onChange,
}: PreferenceToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-primary" : "bg-muted"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}
