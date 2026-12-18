"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiSave,
  FiEdit2,
  FiLayers,
  FiShield,
  FiImage,
  FiSearch,
  FiFileText,
  FiSettings,
  FiLink,
  FiPlus,
  FiTrash2,
  FiCheck,
  FiAlertCircle,
} from "react-icons/fi";

import { MediaField, GalleryEditor } from "./MediaField";
import BeforeAfterEditor from "./BeforeAfterEditor";
import RepeatableEditor from "./RepeatableEditor";
import { adminApi } from "@/lib/api";

const SETTINGS = {
  services: {
    title: "Service",
    plural: "Services",
    base: "/dashboard/services",
    api: adminApi.services,
    icon: FiLayers,
  },
  pillars: {
    title: "Pillar",
    plural: "Pillars",
    base: "/dashboard/pillars",
    api: adminApi.pillars,
    icon: FiShield,
  },
};

const SERVICE_DEFAULT = {
  title: "",
  slug: "",
  number: "",
  category: "",
  pillar: "protect",
  shortDescription: "",
  description: "",
  image: "",
  hero: {
    heading: "",
    subheading: "",
    image: "",
    backgroundVideo: "",
    buttonText: "",
    buttonLink: "",
  },
  images: { main: "", gallery: [] },
  cardMedia: {
    mode: "default",
    defaultImage: "",
    beforeImage: "",
    afterImage: "",
  },
  intro: { heading: "", description: "", image: "" },
  services: [],
  beforeAfter: [],
  relatedServices: [],
  cta: {
    heading: "",
    description: "",
    buttonText: "",
    buttonLink: "",
  },
  seo: {
    title: "",
    description: "",
    keywords: [],
    ogImage: "",
  },
  residential: true,
  commercial: true,
  enabled: true,
  order: 1,
};

const PILLAR_DEFAULT = {
  id: "",
  name: "",
  text: "",
  images: [],
  services: [],
  enabled: true,
  order: 1,
};

const SERVICE_TABS = [
  { id: "overview", label: "Overview", icon: FiFileText },
  { id: "media", label: "Media", icon: FiImage },
  { id: "card", label: "Card design", icon: FiImage },
  { id: "content", label: "Page content", icon: FiLayers },
  // { id: "projects", label: "Projects", icon: FiImage },
  { id: "related", label: "Related", icon: FiLink },
  // { id: "marketing", label: "CTA & SEO", icon: FiSearch },
  { id: "settings", label: "Settings", icon: FiSettings },
];

const PILLAR_TABS = [
  { id: "overview", label: "Overview", icon: FiFileText },
  { id: "gallery", label: "Gallery", icon: FiImage },
  { id: "services", label: "Services", icon: FiLink },
  { id: "settings", label: "Settings", icon: FiSettings },
];

function Section({ title, description, icon: Icon, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#eae8e3] bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-[#eae8e3] px-4 py-5 sm:px-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f9eae7] text-[#c6382b]">
          <Icon size={19} />
        </div>
        <div className="min-w-0">
          <h2 className="font-semibold text-[#252321]">{title}</h2>
          {description && (
            <p className="mt-1 text-xs leading-5 text-[#85817c]">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="space-y-6 p-4 sm:p-6">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  readOnly,
  required = false,
  hint,
}) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="text-xs font-semibold text-[#625e58]">
        {label}
        {required && !readOnly && <span className="ml-1 text-red-500">*</span>}
      </span>
      <input
        type={type}
        value={value ?? ""}
        required={required && !readOnly}
        readOnly={readOnly}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        onChange={(e) =>
          onChange?.(
            type === "number"
              ? e.target.value === ""
                ? ""
                : Number(e.target.value)
              : e.target.value,
          )
        }
        className="w-full min-w-0 rounded-xl border border-[#eae8e3] bg-white px-4 py-3 text-sm text-[#252321] outline-none transition focus:border-[#c6382b] read-only:bg-[#f6f5f2]"
      />
      {hint && <span className="block text-[11px] text-[#99938b]">{hint}</span>}
    </label>
  );
}

function TextField({ label, value, onChange, rows = 4, readOnly }) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="text-xs font-semibold text-[#625e58]">{label}</span>
      <textarea
        rows={rows}
        value={value ?? ""}
        readOnly={readOnly}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full min-w-0 resize-y rounded-xl border border-[#eae8e3] bg-white px-4 py-3 text-sm leading-6 text-[#252321] outline-none transition focus:border-[#c6382b] read-only:bg-[#f6f5f2]"
      />
    </label>
  );
}

function Toggle({ label, checked, onChange, readOnly }) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-xl border border-[#eae8e3] p-4">
      <span className="text-sm font-medium text-[#403d39]">{label}</span>
      <input
        type="checkbox"
        checked={Boolean(checked)}
        disabled={readOnly}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-[#c6382b]"
      />
    </label>
  );
}

function SelectField({ label, value, onChange, options, readOnly }) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-semibold text-[#625e58]">{label}</span>
      <select
        value={value || ""}
        disabled={readOnly}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#eae8e3] bg-white px-4 py-3 text-sm outline-none focus:border-[#c6382b] disabled:bg-[#f6f5f2]"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function getReferenceId(item) {
  return typeof item === "object" ? item?._id : item;
}

function RelatedServicesEditor({ value = [], onChange, readOnly, currentId }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;

    adminApi.services
      .list()
      .then((result) => {
        if (active) setServices(result.data || []);
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const ids = (Array.isArray(value) ? value : [])
    .map(getReferenceId)
    .filter(Boolean);

  const toggle = (id) => {
    if (ids.includes(id)) {
      onChange(ids.filter((item) => item !== id));
    } else {
      onChange([...ids, id]);
    }
  };

  if (loading) {
    return <p className="text-xs text-[#85817c]">Loading services...</p>;
  }

  if (loadError) {
    return (
      <p className="rounded-xl bg-red-50 p-3 text-xs text-red-600">
        {loadError}
      </p>
    );
  }

  const available = services.filter((service) => service._id !== currentId);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-[#85817c]">
          Select services using their MongoDB references.
        </p>
        <span className="rounded-full bg-[#f9eae7] px-3 py-1 text-xs font-semibold text-[#c6382b]">
          {ids.length} selected
        </span>
      </div>

      {!available.length && (
        <p className="text-sm text-[#85817c]">No other services available.</p>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        {available.map((service) => (
          <label
            key={service._id}
            className="flex min-w-0 items-start gap-3 rounded-xl border border-[#eae8e3] p-3"
          >
            <input
              type="checkbox"
              checked={ids.includes(service._id)}
              disabled={readOnly}
              onChange={() => toggle(service._id)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#c6382b]"
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-[#403d39]">
                {service.title}
              </span>
              <span className="block truncate text-[11px] text-[#99938b]">
                {service.slug}
              </span>
              {service.enabled === false && (
                <span className="mt-1 inline-block text-[10px] text-amber-600">
                  Disabled
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function KeywordsEditor({ value = [], onChange, readOnly }) {
  const [keyword, setKeyword] = useState("");
  const keywords = Array.isArray(value) ? value : [];

  const add = () => {
    const next = keyword.trim();
    if (!next || keywords.includes(next)) return;
    onChange([...keywords, next]);
    setKeyword("");
  };

  return (
    <div className="space-y-3">
      <label className="text-xs font-semibold text-[#625e58]">
        SEO keywords
      </label>

      <div className="flex flex-wrap gap-2">
        {keywords.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#f5f3ef] px-3 py-2 text-xs text-[#625e58]"
          >
            <span className="break-all">{item}</span>
            {!readOnly && (
              <button
                type="button"
                onClick={() => onChange(keywords.filter((_, i) => i !== index))}
                className="shrink-0 text-red-500"
              >
                ×
              </button>
            )}
          </span>
        ))}
      </div>

      {!readOnly && (
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add();
              }
            }}
            placeholder="Add keyword"
            className="min-w-0 flex-1 rounded-xl border border-[#eae8e3] px-4 py-3 text-sm outline-none focus:border-[#c6382b]"
          />
          <button
            type="button"
            onClick={add}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#eae8e3] px-4 py-3 text-sm font-medium hover:bg-[#faf9f7]"
          >
            <FiPlus />
            Add
          </button>
        </div>
      )}
    </div>
  );
}

function DeleteDialog({ title, deleting, onCancel, onConfirm }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !deleting) onCancel();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <FiTrash2 size={21} />
        </div>

        <h2 id="delete-title" className="text-lg font-semibold text-[#252321]">
          Delete {title}?
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#77716a]">
          This action permanently deletes this record from the database. This
          cannot be undone.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={deleting}
            onClick={onCancel}
            className="rounded-xl border border-[#eae8e3] px-5 py-3 text-sm font-semibold text-[#403d39] disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={onConfirm}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            <FiTrash2 />
            {deleting ? "Deleting..." : "Delete permanently"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResourceEditor({
  resource = "services",
  mode = "edit",
  recordId,
}) {
  const router = useRouter();

  const config = SETTINGS[resource];
  const isCreate = mode === "create";
  const readOnly = mode === "view";

  const defaults = resource === "services" ? SERVICE_DEFAULT : PILLAR_DEFAULT;

  const tabs = resource === "services" ? SERVICE_TABS : PILLAR_TABS;

  const [form, setForm] = useState(() => ({ ...defaults }));
  const [activeTab, setActiveTab] = useState("overview");

  const [loading, setLoading] = useState(!isCreate);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const update = useCallback((key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }, []);

  const updateNested = useCallback((section, key, value) => {
    setForm((previous) => ({
      ...previous,
      [section]: {
        ...(previous[section] || {}),
        [key]: value,
      },
    }));
  }, []);

  useEffect(() => {
    if (!config) return;

    if (isCreate) {
      setForm({ ...defaults });
      setLoading(false);
      return;
    }

    let active = true;

    async function loadRecord() {
      setLoading(true);
      setError("");

      try {
        const result = await config.api.list();

        const record = result.data?.find((item) => item._id === recordId);

        if (!record) {
          throw new Error(`${config.title} not found.`);
        }

        if (!active) return;

        const merged = {
          ...defaults,
          ...record,
        };

        if (resource === "services") {
          merged.hero = {
            ...SERVICE_DEFAULT.hero,
            ...(record.hero || {}),
          };
          merged.images = {
            ...SERVICE_DEFAULT.images,
            ...(record.images || {}),
          };
          merged.cardMedia = {
            ...SERVICE_DEFAULT.cardMedia,
            ...(record.cardMedia || {}),
          };
          merged.intro = {
            ...SERVICE_DEFAULT.intro,
            ...(record.intro || {}),
          };
          merged.cta = {
            ...SERVICE_DEFAULT.cta,
            ...(record.cta || {}),
          };
          merged.seo = {
            ...SERVICE_DEFAULT.seo,
            ...(record.seo || {}),
          };
          merged.services = record.services || [];
          merged.beforeAfter = record.beforeAfter || [];
          merged.relatedServices = record.relatedServices || [];
        }

        if (resource === "pillars") {
          merged.images = record.images || [];
          merged.services = record.services || [];
        }

        setForm(merged);
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load record.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadRecord();

    return () => {
      active = false;
    };
  }, [config, defaults, isCreate, recordId, resource]);

  const validate = () => {
    if (resource === "services") {
      if (!form.title?.trim()) {
        setActiveTab("overview");
        return "Service title is required.";
      }

      if (!form.slug?.trim()) {
        setActiveTab("overview");
        return "Service slug is required.";
      }

      if (!["protect", "secure", "style", "automate"].includes(form.pillar)) {
        setActiveTab("overview");
        return "Please select a valid pillar.";
      }

      const missingEmbeddedTitle = (form.services || []).some(
        (item) => !item.title?.trim(),
      );

      if (missingEmbeddedTitle) {
        setActiveTab("projects");
        return "Every embedded service must have a title.";
      }
    }

    if (resource === "pillars") {
      if (!form.id?.trim()) {
        setActiveTab("overview");
        return "Pillar ID is required.";
      }

      if (!form.name?.trim()) {
        setActiveTab("overview");
        return "Pillar name is required.";
      }
    }

    return "";
  };

  const buildPayload = () => {
    const payload = { ...form };

    delete payload._id;
    delete payload.__v;
    delete payload.createdAt;
    delete payload.updatedAt;

    if (resource === "services") {
      payload.title = payload.title.trim();
      payload.slug = payload.slug.trim();

      payload.relatedServices = (payload.relatedServices || [])
        .map(getReferenceId)
        .filter(Boolean);

      payload.images = {
        main: payload.images?.main || "",
        gallery: payload.images?.gallery || [],
      };

      payload.services = (payload.services || []).map((item, index) => ({
        ...item,
        title: item.title.trim(),
        order: index + 1,
        gallery: item.gallery || [],
      }));

      payload.beforeAfter = (payload.beforeAfter || []).map((item, index) => ({
        ...item,
        order: index + 1,
      }));

      if (!["default", "beforeAfter"].includes(payload.cardMedia?.mode)) {
        payload.cardMedia.mode = "default";
      }

      payload.seo = {
        ...payload.seo,
        keywords: (payload.seo?.keywords || []).filter(Boolean),
      };
    }

    if (resource === "pillars") {
      payload.id = payload.id.trim();
      payload.name = payload.name.trim();

      payload.services = (payload.services || [])
        .map(getReferenceId)
        .filter(Boolean);
    }

    return payload;
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (saving || readOnly) return;

    setError("");
    setSuccess("");

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);

    try {
      const payload = buildPayload();

      const result = isCreate
        ? await config.api.create(payload)
        : await config.api.update(recordId, payload);

      const savedRecord = result.data;

      setSuccess(result.message || "Changes saved successfully.");

      if (savedRecord) {
        // Keep populated references in state for the current editor.
        setForm((previous) => ({
          ...previous,
          ...savedRecord,
        }));
      }

      const savedId = savedRecord?._id || recordId;

      if (isCreate && savedId) {
        router.replace(`${config.base}/${savedId}/edit`);
        router.refresh();
      }
    } catch (err) {
      setError(err.message || "Unable to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!recordId || deleting) return;

    setDeleting(true);
    setError("");

    try {
      await config.api.delete(recordId);
      router.replace(config.base);
      router.refresh();
    } catch (err) {
      setError(err.message || "Unable to delete record.");
      setShowDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  const currentTab = useMemo(
    () => tabs.find((tab) => tab.id === activeTab) || tabs[0],
    [tabs, activeTab],
  );

  if (!config) {
    return <p className="p-6 text-red-600">Invalid resource type.</p>;
  }

  if (loading) {
    return (
      <div className="flex min-h-72 items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#e8c5bf] border-t-[#c6382b]" />
      </div>
    );
  }

  const Icon = config.icon;

  const heading = isCreate
    ? `Create ${config.title}`
    : readOnly
      ? `View ${config.title}`
      : `Edit ${config.title}`;

  return (
    <>
      <form
        onSubmit={handleSave}
        className="mx-auto w-full max-w-[1200px] space-y-6 pb-8"
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <Link
              href={config.base}
              className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-[#85817c] hover:text-[#c6382b]"
            >
              <FiArrowLeft />
              Back to {config.plural}
            </Link>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f9eae7] text-[#c6382b]">
                <Icon size={21} />
              </div>

              <div className="min-w-0">
                <h1 className="text-xl font-semibold text-[#252321] sm:text-2xl">
                  {heading}
                </h1>
                <p className="mt-1 break-all text-xs text-[#85817c]">
                  {isCreate
                    ? "Add a new content record."
                    : `MongoDB ID: ${recordId}`}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {readOnly ? (
              <>
                <Link
                  href={`${config.base}/${recordId}/edit`}
                  className="flex items-center gap-2 rounded-xl bg-[#c6382b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#a92d27]"
                >
                  <FiEdit2 />
                  Edit
                </Link>

                <button
                  type="button"
                  onClick={() => setShowDelete(true)}
                  className="flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <FiTrash2 />
                  Delete
                </button>
              </>
            ) : (
              <>
                {!isCreate && (
                  <button
                    type="button"
                    onClick={() => setShowDelete(true)}
                    className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <FiTrash2 />
                    Delete
                  </button>
                )}

                <Link
                  href={isCreate ? config.base : `${config.base}/${recordId}`}
                  className="rounded-xl border border-[#eae8e3] bg-white px-5 py-3 text-sm font-semibold"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-[#c6382b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#a92d27] disabled:opacity-50"
                >
                  <FiSave />
                  {saving ? "Saving..." : isCreate ? "Create" : "Save changes"}
                </button>
              </>
            )}
          </div>
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <FiAlertCircle className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            <FiCheck className="mt-0.5 shrink-0" />
            {success}
          </div>
        )}

        {/* Tabs */}
        <div className="sticky top-0 z-20 -mx-1 rounded-2xl border border-[#eae8e3] bg-white/95 p-2 shadow-sm backdrop-blur">
          <div className="flex gap-1 overflow-x-auto pb-1">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setError("");
                  }}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-3 text-xs font-semibold transition sm:px-4 ${
                    active
                      ? "bg-[#c6382b] text-white shadow-sm"
                      : "text-[#77716a] hover:bg-[#f8f6f2] hover:text-[#252321]"
                  }`}
                >
                  <TabIcon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#c6382b]">
              {config.title} editor
            </p>
            <h2 className="mt-1 text-lg font-semibold text-[#252321]">
              {currentTab.label}
            </h2>
          </div>
          <span className="text-xs text-[#99938b]">
            {tabs.findIndex((tab) => tab.id === activeTab) + 1} / {tabs.length}
          </span>
        </div>

        {/* SERVICE: OVERVIEW */}
        {resource === "services" && activeTab === "overview" && (
          <>
          
            <Section
              title="Basic information"
              description="Main identity and content displayed on your website."
              icon={FiFileText}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label="Service title"
                  value={form.title}
                  required
                  readOnly={readOnly}
                  onChange={(v) => update("title", v)}
                />
                <Field
                  label="URL slug"
                  value={form.slug}
                  required
                  readOnly={readOnly}
                  onChange={(v) => update("slug", v)}
                />
                <Field
                  label="Display number"
                  value={form.number}
                  readOnly={readOnly}
                  onChange={(v) => update("number", v)}
                />
                <Field
                  label="Category"
                  value={form.category}
                  readOnly={readOnly}
                  onChange={(v) => update("category", v)}
                />
                <SelectField
                  label="Pillar"
                  value={form.pillar}
                  readOnly={readOnly}
                  onChange={(v) => update("pillar", v)}
                  options={[
                    { value: "protect", label: "Protect" },
                    { value: "secure", label: "Secure" },
                    { value: "style", label: "Style" },
                    { value: "automate", label: "Automate" },
                  ]}
                />
                <Field
                  label="Display order"
                  type="number"
                  value={form.order}
                  readOnly={readOnly}
                  onChange={(v) => update("order", v)}
                />
              </div>

              <Field
                label="Short description"
                value={form.shortDescription}
                readOnly={readOnly}
                onChange={(v) => update("shortDescription", v)}
              />

              <TextField
                label="Full description"
                value={form.description}
                readOnly={readOnly}
                onChange={(v) => update("description", v)}
                rows={6}
              />
            </Section>

            <Section
              title="Service placement"
              description="Choose which website category pages should display this service. You can select either category or both."
              icon={FiLayers}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <Toggle
                  label="Show on Residential page"
                  checked={form.residential === true}
                  readOnly={readOnly}
                  onChange={(value) => update("residential", value)}
                />

                <Toggle
                  label="Show on Commercial page"
                  checked={form.commercial === true}
                  readOnly={readOnly}
                  onChange={(value) => update("commercial", value)}
                />
              </div>

              <div className="rounded-xl bg-[#f9f7f3] p-4">
                <p className="text-xs font-semibold text-[#625e58]">
                  Selected placement
                </p>

                <p className="mt-2 text-sm text-[#c6382b]">
                  {form.residential && form.commercial
                    ? "Residential + Commercial"
                    : form.residential
                      ? "Residential only"
                      : form.commercial
                        ? "Commercial only"
                        : "Not assigned to either category"}
                </p>

                <p className="mt-1 text-[11px] leading-5 text-[#99938b]">
                  A service can appear on both pages. If neither is selected, it
                  will remain available in the general Services collection but
                  will not appear in either category page.
                </p>
              </div>
            </Section>
          </>
        )}

        {/* SERVICE: MEDIA */}
        {resource === "services" && activeTab === "media" && (
          <Section
            title="Main images and hero"
            description="Manage the primary images, gallery and hero content."
            icon={FiImage}
          >
            <div className="grid gap-6 lg:grid-cols-2">
              <MediaField
                label="Main service image"
                value={form.image}
                readOnly={readOnly}
                onChange={(v) => update("image", v)}
              />
              {/* <MediaField
                label="Images main"
                value={form.images?.main}
                readOnly={readOnly}
                onChange={(v) => updateNested("images", "main", v)}
              /> */}
            </div>

            {/* <GalleryEditor
              label="Service image gallery"
              value={form.images?.gallery || []}
              readOnly={readOnly}
              onChange={(v) => updateNested("images", "gallery", v)}
            /> */}

            {/* <div className="border-t border-[#eae8e3] pt-6">
              <h3 className="mb-4 text-sm font-semibold text-[#403d39]">
                Hero content
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label="Hero heading"
                  value={form.hero?.heading}
                  readOnly={readOnly}
                  onChange={(v) => updateNested("hero", "heading", v)}
                />
                <Field
                  label="Hero subheading"
                  value={form.hero?.subheading}
                  readOnly={readOnly}
                  onChange={(v) => updateNested("hero", "subheading", v)}
                />
                <Field
                  label="Button text"
                  value={form.hero?.buttonText}
                  readOnly={readOnly}
                  onChange={(v) => updateNested("hero", "buttonText", v)}
                />
                <Field
                  label="Button link"
                  value={form.hero?.buttonLink}
                  readOnly={readOnly}
                  onChange={(v) => updateNested("hero", "buttonLink", v)}
                />
                <Field
                  label="Background video URL"
                  value={form.hero?.backgroundVideo}
                  readOnly={readOnly}
                  onChange={(v) => updateNested("hero", "backgroundVideo", v)}
                />
              </div>

              <div className="mt-5">
                <MediaField
                  label="Hero image"
                  value={form.hero?.image}
                  readOnly={readOnly}
                  onChange={(v) => updateNested("hero", "image", v)}
                />
              </div>
            </div> */}
          </Section>
        )}

        {/* SERVICE: CARD */}
        {resource === "services" && activeTab === "card" && (
          <Section
            title="Service card media"
            description="Configure the media displayed in your service showcase cards."
            icon={FiImage}
          >
            <SelectField
              label="Card media mode"
              value={form.cardMedia?.mode || "default"}
              readOnly={readOnly}
              onChange={(v) => updateNested("cardMedia", "mode", v)}
              options={[
                { value: "default", label: "Default image" },
                { value: "beforeAfter", label: "Before / After comparison" },
              ]}
            />

            <MediaField
              label="Default card image"
              value={form.cardMedia?.defaultImage}
              readOnly={readOnly}
              onChange={(v) => updateNested("cardMedia", "defaultImage", v)}
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <MediaField
                label="Card before image"
                value={form.cardMedia?.beforeImage}
                readOnly={readOnly}
                onChange={(v) => updateNested("cardMedia", "beforeImage", v)}
              />
              <MediaField
                label="Card after image"
                value={form.cardMedia?.afterImage}
                readOnly={readOnly}
                onChange={(v) => updateNested("cardMedia", "afterImage", v)}
              />
            </div>
          </Section>
        )}

        {/* SERVICE: CONTENT */}
        {resource === "services" && activeTab === "content" && (
          <>
            {/* <Section
              title="Introduction section"
              description="Manage the introduction content on the service detail page."
              icon={FiFileText}
            >
              <Field
                label="Intro heading"
                value={form.intro?.heading}
                readOnly={readOnly}
                onChange={(v) => updateNested("intro", "heading", v)}
              />
              <TextField
                label="Intro description"
                value={form.intro?.description}
                readOnly={readOnly}
                onChange={(v) => updateNested("intro", "description", v)}
              />
              <MediaField
                label="Intro image"
                value={form.intro?.image}
                readOnly={readOnly}
                onChange={(v) => updateNested("intro", "image", v)}
              />
            </Section> */}

            <Section
              title="Embedded services"
              description="Manage individual services displayed within this service page."
              icon={FiLayers}
            >
              <RepeatableEditor
                value={form.services || []}
                readOnly={readOnly}
                onChange={(v) => update("services", v)}
              />
            </Section>
          </>
        )}

        {/* SERVICE: PROJECTS */}
        {resource === "services" && activeTab === "projects" && (
          <Section
            title="Before and after projects"
            description="Add, edit, reorder and remove transformation projects."
            icon={FiImage}
          >
            <BeforeAfterEditor
              value={form.beforeAfter || []}
              readOnly={readOnly}
              onChange={(v) => update("beforeAfter", v)}
            />
          </Section>
        )}

        {/* SERVICE: RELATED */}
        {resource === "services" && activeTab === "related" && (
          <Section
            title="Related services"
            description="Select other services to display as related content."
            icon={FiLink}
          >
            <RelatedServicesEditor
              value={form.relatedServices || []}
              currentId={recordId}
              readOnly={readOnly}
              onChange={(v) => update("relatedServices", v)}
            />
          </Section>
        )}

        {/* SERVICE: CTA + SEO */}
        {resource === "services" && activeTab === "marketing" && (
          <>
            <Section
              title="Call to action"
              description="Manage the CTA content shown on the service page."
              icon={FiFileText}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label="CTA heading"
                  value={form.cta?.heading}
                  readOnly={readOnly}
                  onChange={(v) => updateNested("cta", "heading", v)}
                />
                <Field
                  label="Button text"
                  value={form.cta?.buttonText}
                  readOnly={readOnly}
                  onChange={(v) => updateNested("cta", "buttonText", v)}
                />
                <Field
                  label="Button link"
                  value={form.cta?.buttonLink}
                  readOnly={readOnly}
                  onChange={(v) => updateNested("cta", "buttonLink", v)}
                />
              </div>
              <TextField
                label="CTA description"
                value={form.cta?.description}
                readOnly={readOnly}
                onChange={(v) => updateNested("cta", "description", v)}
              />
            </Section>

            <Section
              title="SEO settings"
              description="Search engine and social sharing metadata."
              icon={FiSearch}
            >
              <Field
                label="SEO title"
                value={form.seo?.title}
                readOnly={readOnly}
                onChange={(v) => updateNested("seo", "title", v)}
              />

              <TextField
                label="SEO description"
                value={form.seo?.description}
                readOnly={readOnly}
                onChange={(v) => updateNested("seo", "description", v)}
              />

              <KeywordsEditor
                value={form.seo?.keywords || []}
                readOnly={readOnly}
                onChange={(v) => updateNested("seo", "keywords", v)}
              />

              <MediaField
                label="SEO social sharing image"
                value={form.seo?.ogImage}
                readOnly={readOnly}
                onChange={(v) => updateNested("seo", "ogImage", v)}
              />
            </Section>
          </>
        )}

        {/* SERVICE / PILLAR SETTINGS */}
        {activeTab === "settings" && (
          <Section
            title="Publishing and visibility"
            description="Control whether this content is enabled on your website."
            icon={FiSettings}
          >
            <Toggle
              label="Published / Enabled"
              checked={form.enabled !== false}
              readOnly={readOnly}
              onChange={(v) => update("enabled", v)}
            />

            {resource === "services" && (
              <div className="grid gap-3 sm:grid-cols-2">
                <Toggle
                  label="Residential"
                  checked={form.residential !== false}
                  readOnly={readOnly}
                  onChange={(v) => update("residential", v)}
                />
                <Toggle
                  label="Commercial"
                  checked={form.commercial !== false}
                  readOnly={readOnly}
                  onChange={(v) => update("commercial", v)}
                />
              </div>
            )}

            <Field
              label="Display order"
              type="number"
              value={form.order}
              readOnly={readOnly}
              onChange={(v) => update("order", v)}
            />
          </Section>
        )}

        {/* PILLAR: OVERVIEW */}
        {resource === "pillars" && activeTab === "overview" && (
          <Section
            title="Pillar information"
            description="Manage the pillar identity and its website content."
            icon={FiFileText}
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Pillar name"
                value={form.name}
                required
                readOnly={readOnly}
                onChange={(v) => update("name", v)}
              />
              <Field
                label="Pillar ID"
                value={form.id}
                required
                readOnly={readOnly}
                onChange={(v) => update("id", v)}
                hint="Unique identifier used by your website."
              />
              <Field
                label="Display order"
                type="number"
                value={form.order}
                readOnly={readOnly}
                onChange={(v) => update("order", v)}
              />
            </div>

            <TextField
              label="Pillar text"
              value={form.text}
              readOnly={readOnly}
              onChange={(v) => update("text", v)}
              rows={5}
            />
          </Section>
        )}

        {/* PILLAR: GALLERY */}
        {resource === "pillars" && activeTab === "gallery" && (
          <Section
            title="Pillar images"
            description="Manage every image displayed in the pillar gallery."
            icon={FiImage}
          >
            <GalleryEditor
              label="Pillar image gallery"
              value={form.images || []}
              readOnly={readOnly}
              onChange={(v) => update("images", v)}
            />
          </Section>
        )}

        {/* PILLAR: SERVICES */}
        {resource === "pillars" && activeTab === "services" && (
          <Section
            title="Associated services"
            description="Select services that belong to this pillar."
            icon={FiLink}
          >
            <RelatedServicesEditor
              value={form.services || []}
              readOnly={readOnly}
              onChange={(v) => update("services", v)}
            />
          </Section>
        )}

        {/* Bottom actions */}
        <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#eae8e3] pt-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {activeTab !== tabs[0].id && (
              <button
                type="button"
                onClick={() => {
                  const index = tabs.findIndex((tab) => tab.id === activeTab);
                  setActiveTab(tabs[index - 1].id);
                }}
                className="rounded-xl border border-[#eae8e3] bg-white px-5 py-3 text-sm font-semibold"
              >
                Previous
              </button>
            )}

            {activeTab !== tabs[tabs.length - 1].id && (
              <button
                type="button"
                onClick={() => {
                  const index = tabs.findIndex((tab) => tab.id === activeTab);
                  setActiveTab(tabs[index + 1].id);
                }}
                className="rounded-xl border border-[#eae8e3] bg-white px-5 py-3 text-sm font-semibold"
              >
                Next section
              </button>
            )}
          </div>

          {!readOnly && (
            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#c6382b] px-7 py-3 text-sm font-semibold text-white hover:bg-[#a92d27] disabled:opacity-50"
            >
              <FiSave />
              {saving
                ? "Saving..."
                : isCreate
                  ? "Create record"
                  : "Save changes"}
            </button>
          )}
        </div>
      </form>

      {showDelete && (
        <DeleteDialog
          title={config.title}
          deleting={deleting}
          onCancel={() => setShowDelete(false)}
          onConfirm={handleDelete}
        />
      )}
    </>
  );
}
