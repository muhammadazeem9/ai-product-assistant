import { useEffect, useState, type FormEvent } from "react";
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

import {
  productService,
  type Product,
  type ProductFAQ,
  type ProductStatus,
} from "../../services/integrations/productService";

function ProductEditorPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);

  const [seoTitle, setSeoTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [primaryKeyword, setPrimaryKeyword] = useState("");
  const [relatedKeywords, setRelatedKeywords] = useState<string[]>([]);
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [imageAltText, setImageAltText] = useState("");
  const [faqs, setFaqs] = useState<ProductFAQ[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeError, setNoticeError] = useState(false);
  const [loadError, setLoadError] = useState("");

  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch product from MongoDB
  useEffect(() => {
    if (!id) {
      setLoadError("Product ID is missing.");
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setLoadError("");

        const data = await productService.getProductById(id);

        if (!isMounted) return;

        setProduct(data);

        setSeoTitle(data.seoTitle || "");
        setMetaDescription(data.metaDescription || "");
        setSlug(data.slug || "");
        setPrimaryKeyword(data.primaryKeyword || "");
        setRelatedKeywords(data.relatedKeywords || []);
        setShortDescription(data.shortDescription || "");
        setDescription(data.description || "");
        setImageAltText(data.imageAltText || "");
        setFaqs(data.faqs || []);
      } catch (error: any) {
        if (!isMounted) return;

        setLoadError(
          error.response?.data?.message ||
            "Unable to load product. Please try again.",
        );
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const showNotice = (message: string, isError = false) => {
    setNotice(message);
    setNoticeError(isError);
  };

  const updateKeyword = (index: number, value: string) => {
    setRelatedKeywords((current) =>
      current.map((keyword, i) => (i === index ? value : keyword)),
    );
  };

  const updateFAQ = (index: number, field: keyof ProductFAQ, value: string) => {
    setFaqs((current) =>
      current.map((faq, i) => (i === index ? { ...faq, [field]: value } : faq)),
    );
  };

  // Save edited product content
  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!id || !product) return;

    const cleanedKeywords = relatedKeywords
      .map((keyword) => keyword.trim())
      .filter(Boolean);

    const cleanedFaqs = faqs.map((faq) => ({
      question: faq.question.trim(),
      answer: faq.answer.trim(),
    }));

    if (cleanedKeywords.length < 2 || cleanedKeywords.length > 8) {
      showNotice("Add between 2 and 8 related keywords.", true);
      return;
    }

    if (
      cleanedFaqs.length < 2 ||
      cleanedFaqs.length > 5 ||
      cleanedFaqs.some((faq) => !faq.question || !faq.answer)
    ) {
      showNotice("Add between 2 and 5 complete FAQs before saving.", true);
      return;
    }

    try {
      setIsSaving(true);
      setNotice("");

      const updatedProduct = await productService.updateProduct(id, {
        seoTitle: seoTitle.trim(),
        metaDescription: metaDescription.trim(),
        slug: slug.trim().toLowerCase(),
        primaryKeyword: primaryKeyword.trim(),
        relatedKeywords: cleanedKeywords,
        shortDescription: shortDescription.trim(),
        description: description.trim(),
        imageAltText: imageAltText.trim(),
        faqs: cleanedFaqs,
      });

      setProduct(updatedProduct);
      showNotice("Product changes saved successfully.");
    } catch (error: any) {
      showNotice(
        error.response?.data?.message ||
          "Unable to save product changes. Please check your fields.",
        true,
      );
    } finally {
      setIsSaving(false);
    }
  };

  // Approve or reject a draft product
  const handleStatusChange = async (
    status: Extract<ProductStatus, "approved" | "rejected">,
  ) => {
    if (!id || !product) return;

    if (product.status !== "draft") {
      showNotice("Only draft products can be approved or rejected.", true);
      return;
    }

    const action = status === "approved" ? "approve" : "reject";

    if (!window.confirm(`Are you sure you want to ${action} this product?`)) {
      return;
    }

    try {
      setIsUpdatingStatus(true);
      setNotice("");

      const updatedProduct = await productService.updateProductStatus(
        id,
        status,
      );

      setProduct(updatedProduct);

      showNotice(
        status === "approved"
          ? "Product approved successfully."
          : "Product rejected successfully.",
      );
    } catch (error: any) {
      showNotice(
        error.response?.data?.message || `Unable to ${action} this product.`,
        true,
      );
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !product) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`,
    );

    if (!confirmed) return;

    try {
      setIsDeleting(true);
      setNotice("");

      await productService.deleteProduct(id);

      navigate("/products", {
        replace: true,
        state: { message: "Product deleted successfully." },
      });
    } catch (error: any) {
      showNotice(
        error.response?.data?.message || "Unable to delete product.",
        true,
      );
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-60 items-center justify-center text-sm text-app-muted">
        Loading product...
      </div>
    );
  }

  if (loadError || !product) {
    return (
      <div className="mx-auto max-w-5xl space-y-4">
        <button
          type="button"
          onClick={() => navigate("/products")}
          className="inline-flex items-center gap-2 text-sm font-medium text-app-muted hover:text-accent"
        >
          <FiArrowLeft size={16} />
          Back to products
        </button>

        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-600">
          {loadError || "Product not found."}
        </div>
      </div>
    );
  }

  const isDraft = product.status === "draft";
  const statusLabel =
    product.status.charAt(0).toUpperCase() + product.status.slice(1);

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
              {statusLabel}
              {isDraft ? " · Awaiting review" : ""}
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-app-text">
              Product Content Editor
            </h1>

            <p className="mt-1 text-sm text-app-muted">
              Review and refine your AI-generated product content.
            </p>
          </div>

          <span className="text-xs text-app-muted">
            Product ID: {product._id}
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
                value={product.name}
                readOnly
                className="w-full rounded-lg border border-app-border bg-surface-muted px-4 py-3 text-sm text-app-muted outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-app-text">
                Category
              </label>
              <input
                value={product.category}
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
                minLength={10}
                required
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
                minLength={50}
                required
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
                  pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                  required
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
                minLength={2}
                required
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
                      minLength={2}
                      required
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
                minLength={20}
                required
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
                minLength={100}
                required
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
                minLength={5}
                required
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
                  minLength={5}
                  required
                  className="w-full rounded-lg border border-app-border bg-surface px-4 py-2.5 text-sm text-app-text outline-none focus:border-accent"
                />

                <textarea
                  value={faq.answer}
                  onChange={(e) => updateFAQ(index, "answer", e.target.value)}
                  placeholder="Enter answer"
                  rows={3}
                  minLength={10}
                  required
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
            className={`rounded-lg border p-4 text-sm ${
              noticeError
                ? "border-red-500/20 bg-red-500/10 text-red-600"
                : "border-emerald-500/20 bg-emerald-500/10 text-app-text"
            }`}
          >
            {notice}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse justify-between gap-3 border-t border-app-border pt-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="rounded-lg border border-app-border px-5 py-2.5 text-sm font-medium text-app-text hover:bg-surface-muted"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting || isSaving || isUpdatingStatus}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiTrash2 size={16} />
              {isDeleting ? "Deleting..." : "Delete Product"}
            </button>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => handleStatusChange("rejected")}
              disabled={!isDraft || isUpdatingStatus || isSaving}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiXCircle size={16} />
              {isUpdatingStatus ? "Updating..." : "Reject"}
            </button>

            <button
              type="submit"
              disabled={isSaving || isUpdatingStatus}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-app-border px-5 py-2.5 text-sm font-medium text-app-text transition hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiSave size={16} />
              {isSaving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => handleStatusChange("approved")}
              disabled={!isDraft || isUpdatingStatus || isSaving}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiCheckCircle size={16} />
              {isUpdatingStatus ? "Updating..." : "Approve Product"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ProductEditorPage;
