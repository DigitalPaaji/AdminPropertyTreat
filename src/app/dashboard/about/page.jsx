
"use client";

import { useEffect, useState } from "react";
import {
  FiSave,
  FiImage,
  FiPlus,
  FiTrash2,
  FiRefreshCw,
  FiAlertCircle,
  FiCheck,
  FiGlobe,
  FiBookOpen,
  FiShield,
  FiGrid,
  FiHome,
  FiStar,
  FiTarget,
  FiSettings,
  FiChevronRight,
} from "react-icons/fi";
import { adminApi } from "@/lib/api";

const DEFAULT_ABOUT = {
  hero: {
    eyebrow: "PROPERTY TREAT CANADA / ABOUT US",
    heading: "Everything your property needs.",
    highlight: "All in one place.",
    description:
      "Smart property solutions for residential and commercial spaces. We bring protection, security, style and automation together under one roof.",
    image: "",
    imageCaption: "Better spaces begin here.",
    enabled: true,
  },

  story: {
    eyebrow: "WHO WE ARE",
    heading: "More than one service.",
    highlight: "A complete property approach.",
    paragraphs: [
      "Property Treat Canada brings together a range of property solutions under one roof.",
      "From protection and security to style and automation, we help make residential and commercial spaces more functional, comfortable and secure.",
      "Our approach is simple: understand your space, bring the right solutions together and make the entire experience easier.",
    ],
    closingText: "One property partner. Multiple possibilities.",
    enabled: true,
  },

  pillarsSection: {
    eyebrow: "THE PROPERTY TREAT APPROACH",
    heading: "Four ideas. One vision for better properties.",
    description:
      "Every solution we provide connects to one of four essential ideas.",
    enabled: true,
  },

  pillars: [
    {
      title: "Protect",
      subtitle: "Preserve what matters",
      description: "Solutions that help protect your property and its surfaces.",
      image: "",
      icon: "shield",
      enabled: true,
      order: 1,
    },
    {
      title: "Secure",
      subtitle: "Feel confident",
      description: "Smart security and access solutions for greater peace of mind.",
      image: "",
      icon: "lock",
      enabled: true,
      order: 2,
    },
    {
      title: "Style",
      subtitle: "Make it yours",
      description: "Design-focused solutions that elevate the look of your space.",
      image: "",
      icon: "star",
      enabled: true,
      order: 3,
    },
    {
      title: "Automate",
      subtitle: "Make life easier",
      description: "Connected technology that makes everyday spaces smarter.",
      image: "",
      icon: "settings",
      enabled: true,
      order: 4,
    },
  ],

  servicesSection: {
    eyebrow: "WHAT WE BRING TOGETHER",
    heading: "Multiple specialties.",
    highlight: "One property partner.",
    description:
      "Explore a connected range of solutions designed for your property.",
    enabled: true,
  },

  propertySection: {
    eyebrow: "WHERE WE MAKE A DIFFERENCE",
    heading: "Solutions for every kind of property.",
    description:
      "Whether it is your home or your workplace, we bring the right solutions together.",
    residential: {
      title: "Residential",
      description:
        "Thoughtful solutions that make your home more secure, comfortable and personal.",
      image: "",
      buttonLabel: "Explore residential",
      href: "/residential",
      enabled: true,
    },
    commercial: {
      title: "Commercial",
      description:
        "Practical property solutions designed around your business and workspace.",
      image: "",
      buttonLabel: "Explore commercial",
      href: "/commercial",
      enabled: true,
    },
    enabled: true,
  },

  whySection: {
    eyebrow: "WHY PROPERTY TREAT",
    heading: "Different needs.",
    highlight: "One place to start.",
    description:
      "Bring multiple property requirements together with one solution partner.",
    buttonLabel: "Talk to our team",
    buttonHref: "/contact",
    enabled: true,
  },

  values: [
    {
      number: "01",
      title: "A connected approach",
      description:
        "Multiple property specialties brought together through one coordinated approach.",
      enabled: true,
      order: 1,
    },
    {
      number: "02",
      title: "Solutions that fit",
      description:
        "Recommendations shaped around your property, priorities and requirements.",
      enabled: true,
      order: 2,
    },
    {
      number: "03",
      title: "Residential and commercial",
      description:
        "Solutions for homes, workplaces and different kinds of properties.",
      enabled: true,
      order: 3,
    },
    {
      number: "04",
      title: "One reliable partner",
      description:
        "A simpler way to explore, coordinate and manage property improvements.",
      enabled: true,
      order: 4,
    },
  ],

 

  seo: {
    title: "About Property Treat Canada",
    description:
      "Discover Property Treat Canada and our connected property solutions for residential and commercial spaces.",
    keywords: [],
  },

  enabled: true,
};

const inputClass =
  "w-full rounded-xl border border-[#eae8e3] bg-white px-4 py-3 text-sm text-[#252321] outline-none transition placeholder:text-[#aaa49c] focus:border-[#c6382b]";

const labelClass =
  "mb-2 block text-xs font-semibold text-[#625e58]";

const tabs = [
  { id: "hero", label: "Hero", icon: FiGlobe },
  { id: "story", label: "Our Story", icon: FiBookOpen },
  { id: "pillars", label: "Four Pillars", icon: FiShield },
  { id: "services", label: "Services", icon: FiGrid },
  { id: "property", label: "Property Types", icon: FiHome },
  { id: "why", label: "Why Us", icon: FiStar },
  { id: "values", label: "Our Values", icon: FiTarget },
  { id: "seo", label: "SEO & Settings", icon: FiSettings },
];

function Section({ title, description, icon: Icon, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#eae8e3] bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-[#eae8e3] px-5 py-5 sm:px-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f9eae7] text-[#c6382b]">
          <Icon size={19} />
        </div>

        <div>
          <h2 className="font-semibold text-[#252321]">{title}</h2>
          {description && (
            <p className="mt-1 text-xs leading-5 text-[#85817c]">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">{children}</div>
    </section>
  );
}

function TextInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <label className="block min-w-0">
      <span className={labelClass}>{label}</span>
      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        className={inputClass}
      />
    </label>
  );
}

function TextArea({ label, value, onChange, rows = 4 }) {
  return (
    <label className="block min-w-0">
      <span className={labelClass}>{label}</span>
      <textarea
        rows={rows}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} resize-y leading-6`}
      />
    </label>
  );
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#eae8e3] p-4">
      <span>
        <span className="block text-sm font-semibold text-[#403d39]">
          {label}
        </span>
        {description && (
          <span className="mt-1 block text-xs text-[#85817c]">
            {description}
          </span>
        )}
      </span>

      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 shrink-0 accent-[#c6382b]"
      />
    </label>
  );
}

function ImageField({ label, value, onChange, onUpload, uploading }) {
  return (
    <div className="space-y-3">
      <span className={labelClass}>{label}</span>

      {value && (
        <div className="relative flex min-h-36 items-center justify-center overflow-hidden rounded-xl border border-[#eae8e3] bg-[#f7f5f1] p-3">
          <img
            src={value}
            alt={label}
            className="max-h-56 max-w-full rounded-lg object-contain"
          />
        </div>
      )}

      <TextInput
        label="Image URL"
        value={value}
        onChange={onChange}
        placeholder="/uploads/image.webp or image URL"
      />

      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#d9d3ca] px-4 py-4 text-sm font-semibold text-[#716d68] transition hover:border-[#c6382b] hover:bg-[#fff9f7] hover:text-[#c6382b]">
        <FiImage size={17} />
        {uploading ? "Uploading image..." : "Upload image"}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          disabled={uploading}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload(file);
            e.target.value = "";
          }}
        />
      </label>
    </div>
  );
}

function getUploadedUrl(result) {
  const data = result?.data;

  if (typeof data === "string") return data;

  if (Array.isArray(data)) {
    const item = data[0];
    return typeof item === "string"
      ? item
      : item?.url || item?.path || item?.location || "";
  }

  if (data && typeof data === "object") {
    const item = data.images?.[0] || data.files?.[0] || data;
    return typeof item === "string"
      ? item
      : item?.url || item?.path || item?.location || "";
  }

  return result?.url || result?.path || "";
}

function mergeAbout(data = {}) {
  return {
    ...DEFAULT_ABOUT,
    ...data,
    hero: { ...DEFAULT_ABOUT.hero, ...(data.hero || {}) },
    story: {
      ...DEFAULT_ABOUT.story,
      ...(data.story || {}),
      paragraphs: Array.isArray(data.story?.paragraphs)
        ? data.story.paragraphs
        : DEFAULT_ABOUT.story.paragraphs,
    },
    pillarsSection: {
      ...DEFAULT_ABOUT.pillarsSection,
      ...(data.pillarsSection || {}),
    },
    pillars: Array.isArray(data.pillars)
      ? data.pillars
      : DEFAULT_ABOUT.pillars,
    servicesSection: {
      ...DEFAULT_ABOUT.servicesSection,
      ...(data.servicesSection || {}),
    },
    propertySection: {
      ...DEFAULT_ABOUT.propertySection,
      ...(data.propertySection || {}),
      residential: {
        ...DEFAULT_ABOUT.propertySection.residential,
        ...(data.propertySection?.residential || {}),
      },
      commercial: {
        ...DEFAULT_ABOUT.propertySection.commercial,
        ...(data.propertySection?.commercial || {}),
      },
    },
    whySection: {
      ...DEFAULT_ABOUT.whySection,
      ...(data.whySection || {}),
    },
    values: Array.isArray(data.values) ? data.values : DEFAULT_ABOUT.values,

    seo: { ...DEFAULT_ABOUT.seo, ...(data.seo || {}) },
  };
}

export default function AboutSettingsPage() {
  const [form, setForm] = useState(DEFAULT_ABOUT);
  const [activeTab, setActiveTab] = useState("hero");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    async function loadAbout() {
      try {
        setLoading(true);
        setError("");

        const response = await adminApi.about.get();

        if (!active) return;
        setForm(mergeAbout(response.data || {}));
      } catch (err) {
        if (active) {
          setError(
            err.message ||
              "Unable to load About settings. Check your API connection and backend route."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAbout();

    return () => {
      active = false;
    };
  }, []);

  // Supports updates such as hero.heading or propertySection.residential.title.
  const updatePath = (path, value) => {
    setForm((previous) => {
      const next = structuredClone(previous);
      const keys = path.split(".");
      let current = next;

      keys.slice(0, -1).forEach((key) => {
        current[key] = current[key] ?? {};
        current = current[key];
      });

      current[keys[keys.length - 1]] = value;
      return next;
    });

    setSuccess("");
  };

  const uploadImage = async (file, path) => {
    try {
      setUploading(path);
      setError("");
      setSuccess("");

      const response = await adminApi.uploadImages([file]);
      const url = getUploadedUrl(response);

      if (!url) {
        throw new Error(
          "Upload completed but no image URL was returned. Check your upload response."
        );
      }

      updatePath(path, url);
      setSuccess("Image uploaded successfully.");
    } catch (err) {
      setError(err.message || "Image upload failed.");
    } finally {
      setUploading("");
    }
  };

  const updateArrayItem = (key, index, field, value) => {
    const updated = [...form[key]];
    updated[index] = { ...updated[index], [field]: value };
    updatePath(key, updated);
  };

  const addArrayItem = (key, item) => {
    updatePath(key, [...form[key], item]);
  };

  const removeArrayItem = (key, index) => {
    updatePath(
      key,
      form[key].filter((_, i) => i !== index)
    );
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (saving) return;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const payload = {
        ...form,
        pillars: form.pillars.map((item, index) => ({
          ...item,
          order: index + 1,
        })),
        values: form.values.map((item, index) => ({
          ...item,
          order: index + 1,
        })),
      };

      await adminApi.about.update(payload);

      setForm(mergeAbout(payload));
      setSuccess("About page settings saved successfully.");
    } catch (err) {
      setError(err.message || "Unable to save About settings.");
    } finally {
      setSaving(false);
    }
  };

  const reload = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await adminApi.about.get();
      setForm(mergeAbout(response.data || {}));
      setSuccess("Saved About settings reloaded.");
    } catch (err) {
      setError(err.message || "Unable to reload About settings.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#e8c5bf] border-t-[#c6382b]" />
      </div>
    );
  }

  const renderHero = () => (
    <Section
      title="Hero section"
      description="Manage the first section visitors see on your About page."
      icon={FiGlobe}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <TextInput
          label="Eyebrow"
          value={form.hero.eyebrow}
          onChange={(v) => updatePath("hero.eyebrow", v)}
        />
        <TextInput
          label="Image caption"
          value={form.hero.imageCaption}
          onChange={(v) => updatePath("hero.imageCaption", v)}
        />
      </div>

      <TextInput
        label="Main heading"
        value={form.hero.heading}
        onChange={(v) => updatePath("hero.heading", v)}
      />

      <TextInput
        label="Highlighted heading"
        value={form.hero.highlight}
        onChange={(v) => updatePath("hero.highlight", v)}
      />

      <TextArea
        label="Description"
        value={form.hero.description}
        onChange={(v) => updatePath("hero.description", v)}
      />

      <ImageField
        label="Hero image"
        value={form.hero.image}
        onChange={(v) => updatePath("hero.image", v)}
        onUpload={(file) => uploadImage(file, "hero.image")}
        uploading={uploading === "hero.image"}
      />

      <Toggle
        label="Enable hero section"
        checked={form.hero.enabled}
        onChange={(v) => updatePath("hero.enabled", v)}
      />
    </Section>
  );

  const renderStory = () => (
    <Section
      title="Our story"
      description="Edit the About introduction and its paragraphs."
      icon={FiBookOpen}
    >
      <TextInput
        label="Eyebrow"
        value={form.story.eyebrow}
        onChange={(v) => updatePath("story.eyebrow", v)}
      />

      <TextInput
        label="Main heading"
        value={form.story.heading}
        onChange={(v) => updatePath("story.heading", v)}
      />

      <TextInput
        label="Highlighted heading"
        value={form.story.highlight}
        onChange={(v) => updatePath("story.highlight", v)}
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className={labelClass}>Story paragraphs</span>
          <button
            type="button"
            onClick={() =>
              updatePath("story.paragraphs", [
                ...form.story.paragraphs,
                "",
              ])
            }
            className="flex items-center gap-1 text-xs font-semibold text-[#c6382b]"
          >
            <FiPlus /> Add paragraph
          </button>
        </div>

        {form.story.paragraphs.map((paragraph, index) => (
          <div key={index} className="rounded-xl border border-[#eae8e3] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#c6382b]">
                PARAGRAPH {index + 1}
              </span>
              <button
                type="button"
                onClick={() =>
                  updatePath(
                    "story.paragraphs",
                    form.story.paragraphs.filter((_, i) => i !== index)
                  )
                }
                className="text-red-500"
                aria-label="Remove paragraph"
              >
                <FiTrash2 />
              </button>
            </div>
            <TextArea
              label="Content"
              value={paragraph}
              onChange={(v) => {
                const updated = [...form.story.paragraphs];
                updated[index] = v;
                updatePath("story.paragraphs", updated);
              }}
            />
          </div>
        ))}
      </div>

      <TextArea
        label="Closing text"
        value={form.story.closingText}
        onChange={(v) => updatePath("story.closingText", v)}
        rows={2}
      />

      <Toggle
        label="Enable story section"
        checked={form.story.enabled}
        onChange={(v) => updatePath("story.enabled", v)}
      />
    </Section>
  );

  const renderPillars = () => (
    <div className="space-y-6">
      <Section
        title="Pillars section heading"
        description="Manage the heading above the four pillar cards."
        icon={FiShield}
      >
        <TextInput
          label="Eyebrow"
          value={form.pillarsSection.eyebrow}
          onChange={(v) => updatePath("pillarsSection.eyebrow", v)}
        />
        <TextInput
          label="Heading"
          value={form.pillarsSection.heading}
          onChange={(v) => updatePath("pillarsSection.heading", v)}
        />
        <TextArea
          label="Description"
          value={form.pillarsSection.description}
          onChange={(v) => updatePath("pillarsSection.description", v)}
        />
        <Toggle
          label="Enable pillars section"
          checked={form.pillarsSection.enabled}
          onChange={(v) => updatePath("pillarsSection.enabled", v)}
        />
      </Section>

      <Section
        title="Pillar cards"
        description="Add, edit, remove and enable the four pillar cards."
        icon={FiGrid}
      >
        <div className="space-y-4">
          {form.pillars.map((item, index) => (
            <div
              key={item._id || index}
              className="space-y-4 rounded-xl border border-[#eae8e3] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#c6382b]">
                  PILLAR {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeArrayItem("pillars", index)}
                  className="flex items-center gap-1 text-xs font-semibold text-red-500"
                >
                  <FiTrash2 /> Remove
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput
                  label="Title"
                  value={item.title}
                  onChange={(v) =>
                    updateArrayItem("pillars", index, "title", v)
                  }
                />
                <TextInput
                  label="Subtitle"
                  value={item.subtitle}
                  onChange={(v) =>
                    updateArrayItem("pillars", index, "subtitle", v)
                  }
                />
              </div>

              <TextArea
                label="Description"
                value={item.description}
                onChange={(v) =>
                  updateArrayItem("pillars", index, "description", v)
                }
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput
                  label="Icon key"
                  value={item.icon}
                  onChange={(v) =>
                    updateArrayItem("pillars", index, "icon", v)
                  }
                  placeholder="shield"
                />
                <ImageField
                  label="Pillar image"
                  value={item.image}
                  onChange={(v) =>
                    updateArrayItem("pillars", index, "image", v)
                  }
                  onUpload={(file) =>
                    uploadImage(file, `pillars.${index}.image`)
                  }
                  uploading={uploading === `pillars.${index}.image`}
                />
              </div>

              <Toggle
                label="Show this pillar"
                checked={item.enabled !== false}
                onChange={(v) =>
                  updateArrayItem("pillars", index, "enabled", v)
                }
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            addArrayItem("pillars", {
              title: "",
              subtitle: "",
              description: "",
              image: "",
              icon: "star",
              enabled: true,
              order: form.pillars.length + 1,
            })
          }
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#d9d3ca] px-4 py-4 text-sm font-semibold text-[#c6382b] hover:bg-[#fff9f7]"
        >
          <FiPlus /> Add Pillar
        </button>
      </Section>
    </div>
  );

  const renderServices = () => (
    <Section
      title="Services section"
      description="Edit the heading and description. Service cards are loaded from your existing Services collection, not duplicated here."
      icon={FiGrid}
    >
      <TextInput
        label="Eyebrow"
        value={form.servicesSection.eyebrow}
        onChange={(v) => updatePath("servicesSection.eyebrow", v)}
      />
      <TextInput
        label="Main heading"
        value={form.servicesSection.heading}
        onChange={(v) => updatePath("servicesSection.heading", v)}
      />
      <TextInput
        label="Highlighted heading"
        value={form.servicesSection.highlight}
        onChange={(v) => updatePath("servicesSection.highlight", v)}
      />
      <TextArea
        label="Description"
        value={form.servicesSection.description}
        onChange={(v) => updatePath("servicesSection.description", v)}
      />
      <Toggle
        label="Enable services section"
        checked={form.servicesSection.enabled}
        onChange={(v) => updatePath("servicesSection.enabled", v)}
      />
      <div className="rounded-xl bg-[#faf7f3] p-4 text-sm leading-6 text-[#716d68]">
        <strong className="text-[#252321]">Note:</strong> To change service
        titles, images, descriptions or visibility, use your existing Services
        management page. This avoids maintaining two different copies of the
        same service data.
      </div>
    </Section>
  );

  const renderPropertyTypes = () => (
    <div className="space-y-6">
      <Section
        title="Property section heading"
        description="Manage the section introducing residential and commercial solutions."
        icon={FiHome}
      >
        <TextInput
          label="Eyebrow"
          value={form.propertySection.eyebrow}
          onChange={(v) => updatePath("propertySection.eyebrow", v)}
        />
        <TextInput
          label="Heading"
          value={form.propertySection.heading}
          onChange={(v) => updatePath("propertySection.heading", v)}
        />
        <TextArea
          label="Description"
          value={form.propertySection.description}
          onChange={(v) => updatePath("propertySection.description", v)}
        />
        <Toggle
          label="Enable property section"
          checked={form.propertySection.enabled}
          onChange={(v) => updatePath("propertySection.enabled", v)}
        />
      </Section>

      {["residential", "commercial"].map((type) => {
        const item = form.propertySection[type];
        const base = `propertySection.${type}`;

        return (
          <Section
            key={type}
            title={`${type.charAt(0).toUpperCase()}${type.slice(1)} card`}
            description={`Manage the ${type} card content and image.`}
            icon={FiHome}
          >
            <TextInput
              label="Title"
              value={item.title}
              onChange={(v) => updatePath(`${base}.title`, v)}
            />
            <TextArea
              label="Description"
              value={item.description}
              onChange={(v) => updatePath(`${base}.description`, v)}
            />
            <ImageField
              label="Card image"
              value={item.image}
              onChange={(v) => updatePath(`${base}.image`, v)}
              onUpload={(file) => uploadImage(file, `${base}.image`)}
              uploading={uploading === `${base}.image`}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput
                label="Button label"
                value={item.buttonLabel}
                onChange={(v) => updatePath(`${base}.buttonLabel`, v)}
              />
              <TextInput
                label="Button URL"
                value={item.href}
                onChange={(v) => updatePath(`${base}.href`, v)}
              />
            </div>
            <Toggle
              label={`Show ${type} card`}
              checked={item.enabled}
              onChange={(v) => updatePath(`${base}.enabled`, v)}
            />
          </Section>
        );
      })}
    </div>
  );

  const renderWhy = () => (
    <Section
      title="Why Property Treat"
      description="Manage the Why Choose Us section heading and call to action."
      icon={FiStar}
    >
      <TextInput
        label="Eyebrow"
        value={form.whySection.eyebrow}
        onChange={(v) => updatePath("whySection.eyebrow", v)}
      />
      <TextInput
        label="Main heading"
        value={form.whySection.heading}
        onChange={(v) => updatePath("whySection.heading", v)}
      />
      <TextInput
        label="Highlighted heading"
        value={form.whySection.highlight}
        onChange={(v) => updatePath("whySection.highlight", v)}
      />
      <TextArea
        label="Description"
        value={form.whySection.description}
        onChange={(v) => updatePath("whySection.description", v)}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          label="Button label"
          value={form.whySection.buttonLabel}
          onChange={(v) => updatePath("whySection.buttonLabel", v)}
        />
        <TextInput
          label="Button URL"
          value={form.whySection.buttonHref}
          onChange={(v) => updatePath("whySection.buttonHref", v)}
        />
      </div>
      <Toggle
        label="Enable Why Property Treat section"
        checked={form.whySection.enabled}
        onChange={(v) => updatePath("whySection.enabled", v)}
      />
    </Section>
  );

  const renderValues = () => (
    <Section
      title="Our values"
      description="Add, edit, reorder and remove the value cards shown on the About page."
      icon={FiTarget}
    >
      <div className="space-y-4">
        {form.values.map((item, index) => (
          <div
            key={item._id || index}
            className="space-y-4 rounded-xl border border-[#eae8e3] p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#c6382b]">
                VALUE {index + 1}
              </span>
              <button
                type="button"
                onClick={() => removeArrayItem("values", index)}
                className="flex items-center gap-1 text-xs font-semibold text-red-500"
              >
                <FiTrash2 /> Remove
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput
                label="Number"
                value={item.number}
                onChange={(v) =>
                  updateArrayItem("values", index, "number", v)
                }
              />
              <TextInput
                label="Title"
                value={item.title}
                onChange={(v) =>
                  updateArrayItem("values", index, "title", v)
                }
              />
            </div>

            <TextArea
              label="Description"
              value={item.description}
              onChange={(v) =>
                updateArrayItem("values", index, "description", v)
              }
            />

            <Toggle
              label="Show this value"
              checked={item.enabled !== false}
              onChange={(v) =>
                updateArrayItem("values", index, "enabled", v)
              }
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() =>
          addArrayItem("values", {
            number: String(form.values.length + 1).padStart(2, "0"),
            title: "",
            description: "",
            enabled: true,
            order: form.values.length + 1,
          })
        }
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#d9d3ca] px-4 py-4 text-sm font-semibold text-[#c6382b] hover:bg-[#fff9f7]"
      >
        <FiPlus /> Add Value
      </button>
    </Section>
  );

 
  const renderSEO = () => (
    <div className="space-y-6">
      <Section
        title="SEO metadata"
        description="Manage the search engine title, description and keywords for the About page."
        icon={FiGlobe}
      >
        <TextInput
          label="SEO title"
          value={form.seo.title}
          onChange={(v) => updatePath("seo.title", v)}
        />
        <TextArea
          label="SEO description"
          value={form.seo.description}
          onChange={(v) => updatePath("seo.description", v)}
          rows={3}
        />
        <TextInput
          label="Keywords (comma separated)"
          value={Array.isArray(form.seo.keywords)
            ? form.seo.keywords.join(", ")
            : form.seo.keywords}
          onChange={(v) =>
            updatePath(
              "seo.keywords",
              v.split(",").map((item) => item.trim()).filter(Boolean)
            )
          }
        />
      </Section>

      <Section
        title="Page visibility"
        description="Control whether the About page is enabled on the public website."
        icon={FiSettings}
      >
        <Toggle
          label="Enable About page"
          description="Turn the About page on or off on the public website."
          checked={form.enabled}
          onChange={(v) => updatePath("enabled", v)}
        />
      </Section>
    </div>
  );

  const renderActiveTab = () => {
    switch (activeTab) {
      case "hero":
        return renderHero();
      case "story":
        return renderStory();
      case "pillars":
        return renderPillars();
      case "services":
        return renderServices();
      case "property":
        return renderPropertyTypes();
      case "why":
        return renderWhy();
      case "values":
        return renderValues();
      case "seo":
        return renderSEO();
      default:
        return renderHero();
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="mx-auto w-full max-w-[1400px] space-y-6 pb-10"
    >
      {/* Page header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#c6382b]">
            Website management
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-[#252321]">
            About Page Settings
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#85817c]">
            Manage every section of your About page. Edit content, images,
            buttons and visibility without changing the website layout.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving || Boolean(uploading)}
          className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#c6382b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a92d27] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiSave />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Alerts */}
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <FiAlertCircle className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          <FiCheck className="mt-0.5 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="rounded-2xl border border-[#eae8e3] bg-white p-2 shadow-sm">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#c6382b] text-white shadow-sm"
                    : "text-[#716d68] hover:bg-[#faf5f3] hover:text-[#c6382b]"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active tab content */}
      <div className="min-w-0">{renderActiveTab()}</div>

      {/* Bottom actions */}
      <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#eae8e3] pt-5 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={reload}
          disabled={saving || Boolean(uploading)}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#eae8e3] px-5 py-3 text-sm font-semibold text-[#625e58] transition hover:bg-[#faf9f7] disabled:opacity-50"
        >
          <FiRefreshCw />
          Reload saved settings
        </button>

        <button
          type="submit"
          disabled={saving || Boolean(uploading)}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#c6382b] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#a92d27] disabled:opacity-50"
        >
          <FiSave />
          {saving ? "Saving..." : "Save About Page"}
        </button>
      </div>
    </form>
  );
}
