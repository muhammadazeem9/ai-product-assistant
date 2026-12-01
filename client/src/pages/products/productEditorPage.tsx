import { useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiSave,
  FiCheckCircle,
  FiXCircle,
  FiPlus,
  FiTrash2,
  FiSearch,
  FiFileText,
} from "react-icons/fi";

type FAQ = {
  question: string;
  answer: string;
};

function ProductEditorPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [seoTitle, setSeoTitle] = useState(
    "Wireless Bluetooth Keyboard | Compact Wireless Keyboard",
  );
  const [metaDescription, setMetaDescription] = useState(
    "Explore this wireless Bluetooth keyboard for convenient typing and everyday use. Discover its features and practical design.",
  );
  const [slug, setSlug] = useState("wireless-bluetooth-keyboard");
  const [primaryKeyword, setPrimaryKeyword] = useState(
    "wireless bluetooth keyboard",
  );
  const [relatedKeywords, setRelatedKeywords] = useState([
    "wireless keyboard",
    "bluetooth keyboard",
    "compact keyboard",
  ]);
  const [shortDescription, setShortDescription] = useState(
    "A wireless Bluetooth keyboard designed for convenient typing and everyday productivity.",
  );
  const [description, setDescription] = useState(
    "The Wireless Bluetooth Keyboard provides a convenient typing experience for everyday work and personal use. Its wireless Bluetooth connectivity allows you to work without a traditional wired connection. Designed for users who need a practical keyboard for their daily tasks, it offers a straightforward solution for typing and productivity.",
  );
  const [imageAltText, setImageAltText] = useState(
    "Wireless Bluetooth keyboard for everyday typing",
  );
  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      question: "What is this product?",
      answer:
        "This is a wireless Bluetooth keyboard designed for everyday typing and productivity.",
    },
    {
      question: "How does it connect?",
      answer:
        "The keyboard uses Bluetooth connectivity to connect wirelessly to compatible devices.",
    },
  ]);
  const [notice, setNotice] = useState("");

  const updateKeyword = (index: number, value: string) => {
    setRelatedKeywords((current) =>
      current.map((keyword, i) => (i === index ? value : keyword)),
    );
  };

  const updateFAQ = (index: number, field: keyof FAQ, value: string) => {
    setFaqs((current) =>
      current.map((faq, i) => (i === index ? { ...faq, [field]: value } : faq)),
    );
  };

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(
      "Editor UI is ready. Saving changes will be connected to the backend later.",
    );
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Header */}
      <section>
        <button
          type="button"
          onClick={() => navigate("/products")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-app-muted hover:text-accent"
        >
          <FiArrowLeft size={16} />
          Back to products
        </button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-600">
              <FiFileText size={14} />
              Draft · Awaiting review
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-app-text">
              Product Content Editor
            </h1>

            <p className="mt-1 text-sm text-app-muted">
              Review and refine your AI-generated product content.
            </p>
          </div>

          <span className="text-xs text-app-muted">
            Product ID: {id || "Sample"}
          </span>
        </div>
      </section>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Product information */}
        <section className="rounded-xl border border-app-border bg-surface p-5 sm:p-6">
          <h2 className="font-semibold text-app-text">Product Information</h2>

          <p className="mt-1 text-sm text-app-muted">
            Basic information used to generate your content.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-app-text">
                Product Name
              </label>
              <input
                value="Wireless Bluetooth Keyboard"
                readOnly
                className="w-full rounded-lg border border-app-border bg-surface-muted px-4 py-3 text-sm text-app-muted outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-app-text">
                Category
              </label>
              <input
                value="Electronics"
                readOnly
                className="w-full rounded-lg border border-app-border bg-surface-muted px-4 py-3 text-sm text-app-muted outline-none"
              />
            </div>
          </div>
        </section>

        {/* SEO settings */}
        <section className="rounded-xl border border-app-border bg-surface">
          <div className="border-b border-app-border p-5 sm:px-6">
            <div className="flex items-center gap-2">
              <FiSearch className="text-accent" size={19} />
              <h2 className="font-semibold text-app-text">SEO Settings</h2>
            </div>
            <p className="mt-1 text-sm text-app-muted">
              Optimize how your product appears in search results.
            </p>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div>
              <label
                htmlFor="seo-title"
                className="mb-2 block text-sm font-medium text-app-text"
              >
                SEO Title
              </label>
              <input
                id="seo-title"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                maxLength={70}
                className="w-full rounded-lg border border-app-border bg-surface px-4 py-3 text-sm text-app-text outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
              <p className="mt-1 text-right text-xs text-app-muted">
                {seoTitle.length}/70
              </p>
            </div>

            <div>
              <label
                htmlFor="meta-description"
                className="mb-2 block text-sm font-medium text-app-text"
              >
                Meta Description
              </label>
              <textarea
                id="meta-description"
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                rows={3}
                maxLength={180}
                className="w-full resize-y rounded-lg border border-app-border bg-surface px-4 py-3 text-sm leading-6 text-app-text outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
              <p className="mt-1 text-right text-xs text-app-muted">
                {metaDescription.length}/180
              </p>
            </div>

            <div>
              <label
                htmlFor="slug"
                className="mb-2 block text-sm font-medium text-app-text"
              >
                URL Slug
              </label>
              <div className="flex items-center overflow-hidden rounded-lg border border-app-border">
                <span className="bg-surface-muted px-3 py-3 text-xs text-app-muted">
                  /products/
                </span>
                <input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="min-w-0 flex-1 bg-surface px-3 py-3 text-sm text-app-text outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="primary-keyword"
                className="mb-2 block text-sm font-medium text-app-text"
              >
                Primary Keyword
              </label>
              <input
                id="primary-keyword"
                value={primaryKeyword}
                onChange={(e) => setPrimaryKeyword(e.target.value)}
                className="w-full rounded-lg border border-app-border bg-surface px-4 py-3 text-sm text-app-text outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-app-text">
                Related Keywords
              </label>

              <div className="space-y-2">
                {relatedKeywords.map((keyword, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      value={keyword}
                      onChange={(e) => updateKeyword(index, e.target.value)}
                      className="min-w-0 flex-1 rounded-lg border border-app-border bg-surface px-4 py-2.5 text-sm text-app-text outline-none focus:border-accent"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setRelatedKeywords((current) =>
                          current.filter((_, i) => i !== index),
                        )
                      }
                      disabled={relatedKeywords.length <= 2}
                      className="rounded-lg p-2.5 text-app-muted hover:bg-red-50 hover:text-red-600 disabled:opacity-30 dark:hover:bg-red-950/30"
                      aria-label="Remove keyword"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setRelatedKeywords((current) =>
                    current.length < 8 ? [...current, ""] : current,
                  )
                }
                disabled={relatedKeywords.length >= 8}
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent disabled:opacity-40"
              >
                <FiPlus size={15} />
                Add keyword
              </button>
            </div>
          </div>
        </section>

        {/* Product descriptions */}
        <section className="rounded-xl border border-app-border bg-surface">
          <div className="border-b border-app-border p-5 sm:px-6">
            <h2 className="font-semibold text-app-text">
              Product Descriptions
            </h2>
            <p className="mt-1 text-sm text-app-muted">
              Refine the content customers will read.
            </p>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div>
              <label
                htmlFor="short-description"
                className="mb-2 block text-sm font-medium text-app-text"
              >
                Short Description
              </label>
              <textarea
                id="short-description"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                rows={3}
                maxLength={500}
                className="w-full resize-y rounded-lg border border-app-border bg-surface px-4 py-3 text-sm leading-6 text-app-text outline-none focus:border-accent"
              />
              <p className="mt-1 text-right text-xs text-app-muted">
                {shortDescription.length}/500
              </p>
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-medium text-app-text"
              >
                Full Product Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={8}
                maxLength={3000}
                className="w-full resize-y rounded-lg border border-app-border bg-surface px-4 py-3 text-sm leading-6 text-app-text outline-none focus:border-accent"
              />
              <p className="mt-1 text-right text-xs text-app-muted">
                {description.length}/3000
              </p>
            </div>

            <div>
              <label
                htmlFor="image-alt"
                className="mb-2 block text-sm font-medium text-app-text"
              >
                Image Alt Text
              </label>
              <input
                id="image-alt"
                value={imageAltText}
                onChange={(e) => setImageAltText(e.target.value)}
                maxLength={200}
                className="w-full rounded-lg border border-app-border bg-surface px-4 py-3 text-sm text-app-text outline-none focus:border-accent"
              />
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-xl border border-app-border bg-surface">
          <div className="border-b border-app-border p-5 sm:px-6">
            <h2 className="font-semibold text-app-text">
              Frequently Asked Questions
            </h2>
            <p className="mt-1 text-sm text-app-muted">
              Review useful questions customers may ask.
            </p>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="space-y-3 rounded-lg border border-app-border p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-app-muted">
                    Question {index + 1}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setFaqs((current) =>
                        current.filter((_, i) => i !== index),
                      )
                    }
                    disabled={faqs.length <= 2}
                    className="text-app-muted hover:text-red-600 disabled:opacity-30"
                    aria-label="Remove FAQ"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>

                <input
                  value={faq.question}
                  onChange={(e) => updateFAQ(index, "question", e.target.value)}
                  placeholder="Enter question"
                  className="w-full rounded-lg border border-app-border bg-surface px-4 py-2.5 text-sm text-app-text outline-none focus:border-accent"
                />

                <textarea
                  value={faq.answer}
                  onChange={(e) => updateFAQ(index, "answer", e.target.value)}
                  placeholder="Enter answer"
                  rows={3}
                  className="w-full resize-y rounded-lg border border-app-border bg-surface px-4 py-2.5 text-sm leading-6 text-app-text outline-none focus:border-accent"
                />
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setFaqs((current) =>
                  current.length < 5
                    ? [...current, { question: "", answer: "" }]
                    : current,
                )
              }
              disabled={faqs.length >= 5}
              className="inline-flex items-center gap-2 text-sm font-medium text-accent disabled:opacity-40"
            >
              <FiPlus size={15} />
              Add FAQ
            </button>
          </div>
        </section>

        {/* Feedback */}
        {notice && (
          <div
            role="status"
            className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-app-text"
          >
            {notice}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse justify-between gap-3 border-t border-app-border pt-5 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="rounded-lg border border-app-border px-5 py-2.5 text-sm font-medium text-app-text hover:bg-surface-muted"
          >
            Cancel
          </button>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                setNotice(
                  "Reject action will be connected to the backend approval endpoint later.",
                )
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-500/10"
            >
              <FiXCircle size={16} />
              Reject
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-app-border px-5 py-2.5 text-sm font-medium text-app-text transition hover:bg-surface-muted"
            >
              <FiSave size={16} />
              Save Changes
            </button>

            <button
              type="button"
              onClick={() =>
                setNotice(
                  "Approval action will be connected to the backend endpoint later.",
                )
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              <FiCheckCircle size={16} />
              Approve Product
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ProductEditorPage;
