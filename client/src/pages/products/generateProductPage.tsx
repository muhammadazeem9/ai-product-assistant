import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiPlus,
  FiTrash2,
  FiZap,
  FiPackage,
  FiInfo,
} from "react-icons/fi";

function GenerateProductPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [features, setFeatures] = useState<string[]>([""]);
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [notice, setNotice] = useState("");

  const updateFeature = (index: number, value: string) => {
    setFeatures((current) =>
      current.map((feature, i) => (i === index ? value : feature)),
    );
  };

  const addFeature = () => {
    if (features.length < 20) {
      setFeatures((current) => [...current, ""]);
    }
  };

  const removeFeature = (index: number) => {
    setFeatures((current) => current.filter((_, i) => i !== index));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setNotice(
      "Your form is ready. AI generation will be connected to the backend in the next integration phase.",
    );
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Header */}
      <section>
        <button
          type="button"
          onClick={() => navigate("/products")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-app-muted transition hover:text-accent"
        >
          <FiArrowLeft size={16} />
          Back to products
        </button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
              <FiZap size={14} />
              AI-powered content creation
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-app-text">
              Generate Product Content
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-app-muted">
              Provide your product information and let AI create SEO-friendly
              product content, descriptions, keywords, and metadata.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-app-border bg-surface px-3 py-2 text-xs text-app-muted">
            <FiPackage size={16} className="text-accent" />
            New product draft
          </div>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic information */}
        <section className="rounded-xl border border-app-border bg-surface">
          <div className="border-b border-app-border px-5 py-5 sm:px-6">
            <h2 className="font-semibold text-app-text">Basic Information</h2>
            <p className="mt-1 text-sm text-app-muted">
              Start with the essential details about your product.
            </p>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div>
              <label
                htmlFor="product-name"
                className="mb-2 block text-sm font-medium text-app-text"
              >
                Product Name <span className="text-red-500">*</span>
              </label>

              <input
                id="product-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                minLength={2}
                maxLength={120}
                required
                placeholder="e.g. Wireless Bluetooth Keyboard"
                className="w-full rounded-lg border border-app-border bg-surface px-4 py-3 text-sm text-app-text outline-none transition placeholder:text-app-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
              />

              <p className="mt-1.5 text-xs text-app-muted">
                Use a clear product name. Maximum 120 characters.
              </p>
            </div>

            <div>
              <label
                htmlFor="product-category"
                className="mb-2 block text-sm font-medium text-app-text"
              >
                Product Category <span className="text-red-500">*</span>
              </label>

              <input
                id="product-category"
                type="text"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                minLength={2}
                maxLength={80}
                required
                placeholder="e.g. Electronics, Home & Living, Fashion"
                className="w-full rounded-lg border border-app-border bg-surface px-4 py-3 text-sm text-app-text outline-none transition placeholder:text-app-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
              />

              <p className="mt-1.5 text-xs text-app-muted">
                Maximum 80 characters.
              </p>
            </div>
          </div>
        </section>

        {/* Product features */}
        <section className="rounded-xl border border-app-border bg-surface">
          <div className="flex flex-col justify-between gap-3 border-b border-app-border px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="font-semibold text-app-text">Product Features</h2>
              <p className="mt-1 text-sm text-app-muted">
                Add the important features AI should consider.
              </p>
            </div>

            <span className="text-xs text-app-muted">
              {features.length}/20 features
            </span>
          </div>

          <div className="space-y-3 p-5 sm:p-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-sm font-semibold text-accent">
                  {index + 1}
                </div>

                <input
                  type="text"
                  value={feature}
                  onChange={(event) => updateFeature(index, event.target.value)}
                  maxLength={100}
                  placeholder={`Product feature ${index + 1}`}
                  aria-label={`Product feature ${index + 1}`}
                  className="min-w-0 flex-1 rounded-lg border border-app-border bg-surface px-4 py-2.5 text-sm text-app-text outline-none transition placeholder:text-app-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
                />

                <button
                  type="button"
                  onClick={() => removeFeature(index)}
                  disabled={features.length === 1}
                  aria-label={`Remove feature ${index + 1}`}
                  className="rounded-lg p-2.5 text-app-muted transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-red-950/30"
                >
                  <FiTrash2 size={17} />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={addFeature}
              disabled={features.length >= 20}
              className="mt-2 inline-flex items-center gap-2 rounded-lg border border-dashed border-app-border px-4 py-2.5 text-sm font-medium text-accent transition hover:border-accent hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiPlus size={16} />
              Add another feature
            </button>
          </div>
        </section>

        {/* Additional information */}
        <section className="rounded-xl border border-app-border bg-surface">
          <div className="border-b border-app-border px-5 py-5 sm:px-6">
            <h2 className="font-semibold text-app-text">
              Additional Information
            </h2>
            <p className="mt-1 text-sm text-app-muted">
              Give AI more context to improve the generated content.
            </p>
          </div>

          <div className="p-5 sm:p-6">
            <label
              htmlFor="additional-info"
              className="mb-2 block text-sm font-medium text-app-text"
            >
              Product details and instructions
            </label>

            <textarea
              id="additional-info"
              value={additionalInfo}
              onChange={(event) => setAdditionalInfo(event.target.value)}
              maxLength={1000}
              rows={5}
              placeholder="Describe the target audience, product benefits, materials, use cases, tone of voice, or any other useful information..."
              className="w-full resize-y rounded-lg border border-app-border bg-surface px-4 py-3 text-sm leading-6 text-app-text outline-none transition placeholder:text-app-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
            />

            <div className="mt-2 flex justify-end">
              <span className="text-xs text-app-muted">
                {additionalInfo.length}/1000 characters
              </span>
            </div>
          </div>
        </section>

        {/* Information note */}
        <div className="flex items-start gap-3 rounded-lg border border-accent/20 bg-accent-soft p-4">
          <FiInfo className="mt-0.5 shrink-0 text-accent" size={18} />
          <p className="text-xs leading-5 text-app-muted">
            Generated content will be saved as a draft for review. You can
            review and edit SEO details before approving the product.
          </p>
        </div>

        {/* Feedback */}
        {notice && (
          <div
            role="status"
            className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-app-text"
          >
            {notice}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-app-border pt-5 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="rounded-lg border border-app-border px-5 py-2.5 text-sm font-medium text-app-text transition hover:bg-surface-muted"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            <FiZap size={17} />
            Generate AI Content
          </button>
        </div>
      </form>
    </div>
  );
}

export default GenerateProductPage;
