
"use client";

import { useEffect, useRef, useState } from "react";
import {
  FiSave,
  FiPlus,
  FiTrash2,
  FiChevronDown,
  FiChevronUp,
  FiRefreshCw,
} from "react-icons/fi";

import { adminApi } from "../../lib/api";

const emptySlide = {
  headingLines: ["New Heading", "Second Line"],
  description: "",
  backgroundImage: "",
  stats: [],
  buttonText: "Explore Services",
  buttonLink: "/services",
  enabled: true,
  order: 0,
};

const emptyPanel = {
  heading: "",
  image: "",
  buttonText: "Explore",
  buttonLink: "/services",
};

const initialData = {
  enabled: true,

  hero: {
    autoplayMs: 7000,
    exploreText: "Explore Services",
    slides: [],
  },
residential: {
  panels: [
    {
      heading: "Residential Solutions",
      image: "",
      buttonText: "Explore Residential",
      buttonLink: "/services",
    },
    {
      heading: "Commercial Solutions",
      image: "",
      buttonText: "Explore Commercial",
      buttonLink: "/services/commercial-solutions",
    },
  ],
},

  circularReveal: {
    enabled: true,
    image: "",
    headingLines: [],
    description: "",
  },

servicesShowcase: {
  enabled: true,
  eyebrow: "PROPERTY TREAT CANADA",
  heading: "Everything your property needs.",
  highlight: "All under one roof.",
  description:
    "From smart security and glass protection to custom interiors and intelligent automation, discover solutions designed around your property.",
  label: "Our Solutions",
  exploreText: "Explore All",
  exploreLink: "/services",
  bottomText: "Discover all our property solutions",
},

  brandPillars: {
    enabled: true,
    sectionLabel: "",
  },
};

function Field({
  label,
  value,
  onChange,
  multiline = false,
  placeholder = "",
  type = "text",
}) {
  const className =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100";

  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-gray-700">{label}</span>

      {multiline ? (
        <textarea
          rows={4}
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${className} resize-y`}
        />
      ) : (
        <input
          type={type}
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={className}
        />
      )}
    </label>
  );
}


function ImageUploadField({ label, value, onChange }) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function handleUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      setUploading(true);
      setUploadError("");

      const response = await adminApi.uploadImages([file]);

      const uploadedImage =
        response?.data?.images?.[0] ||
        response?.data?.image;

      if (!uploadedImage?.url) {
        throw new Error("The server did not return an image URL.");
      }

      // The backend currently returns an absolute image URL.
      onChange(uploadedImage.url);
    } catch (error) {
      setUploadError(error.message || "Image upload failed.");
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  return (
    <div className="space-y-3">
      <label className="block space-y-2">
        <span className="text-sm font-medium text-gray-700">
          {label}
        </span>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading
              ? "Uploading..."
              : value
                ? "Replace Image"
                : "Upload Image"}
          </button>

          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              disabled={uploading}
              className="text-sm font-medium text-red-600 hover:text-red-700"
            >
              Remove Image
            </button>
          )}
        </div>
      </label>

      {uploadError && (
        <p className="text-sm text-red-600">{uploadError}</p>
      )}

{value && (
  <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
    <img
      src={
        value.startsWith("/uploads/")
          ? `${(
              process.env.NEXT_PUBLIC_API_URL ||
              "http://localhost:8000/api"
            ).replace(/\/api\/?$/, "")}${value}`
          : value
      }
      alt={`${label} preview`}
      className="h-44 w-full object-cover"
    />
  </div>
)}

      <Field
        label="Image URL"
        value={value || ""}
        placeholder="/uploads/image.webp or https://..."
        onChange={onChange}
      />

      <p className="text-xs text-gray-500">
        Images are uploaded to the server and converted to WebP.
        Save Homepage to store the image URL in the homepage settings.
      </p>
    </div>
  );
}


function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-700">
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-red-600"
      />
      {label}
    </label>
  );
}

function Section({ title, description, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-7"
      >
        <div>
          <h2 className="font-semibold text-gray-900">{title}</h2>
          {description && (
            <p className="mt-1 text-sm text-gray-500">{description}</p>
          )}
        </div>

        {open ? <FiChevronUp /> : <FiChevronDown />}
      </button>

      {open && (
        <div className="space-y-6 border-t border-gray-100 p-5 md:p-7">
          {children}
        </div>
      )}
    </section>
  );
}

export default function HomepageEditor() {
  const [form, setForm] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

const [activeTab, setActiveTab] = useState("overview");

const tabs = [
  { id: "overview", label: "Overview", number: "01" },
  { id: "hero", label: "Hero Section", number: "02" },
  { id: "residential", label: "Residential & Commercial", number: "03" },
  { id: "circular", label: "Circular Reveal", number: "04" },
  { id: "services", label: "Services Showcase", number: "05" },
  { id: "pillars", label: "Brand Pillars", number: "06" },
];

  useEffect(() => {
    loadHomepage();
  }, []);

  async function loadHomepage() {
    try {
      setLoading(true);
      setError("");

      const response = await adminApi.homepage.get();
      const data = response?.data?.homepage || response?.data;

      if (data) {
        setForm({
          ...initialData,
          ...data,
          hero: {
            ...initialData.hero,
            ...(data.hero || {}),
            slides: data.hero?.slides || [],
          },
        residential: {
  ...initialData.residential,
  ...(data.residential || {}),
  panels:
    data.residential?.panels?.length === 2
      ? data.residential.panels
      : initialData.residential.panels,
},
          circularReveal: {
            ...initialData.circularReveal,
            ...(data.circularReveal || {}),
          },
          servicesShowcase: {
            ...initialData.servicesShowcase,
            ...(data.servicesShowcase || {}),
          },
          brandPillars: {
            ...initialData.brandPillars,
            ...(data.brandPillars || {}),
          },
        });
      }
    } catch (err) {
      setError(err.message || "Unable to load homepage settings.");
    } finally {
      setLoading(false);
    }
  }

  function updateSection(section, field, value) {
    setForm((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
  }

  function updateSlide(index, field, value) {
    setForm((current) => {
      const slides = [...current.hero.slides];
      slides[index] = {
        ...slides[index],
        [field]: value,
      };

      return {
        ...current,
        hero: {
          ...current.hero,
          slides,
        },
      };
    });
  }

  function addSlide() {
    setForm((current) => ({
      ...current,
      hero: {
        ...current.hero,
        slides: [
          ...current.hero.slides,
          {
            ...emptySlide,
            headingLines: [...emptySlide.headingLines],
            order: current.hero.slides.length + 1,
          },
        ],
      },
    }));
  }

  function deleteSlide(index) {
    if (!window.confirm("Delete this hero slide?")) return;

    setForm((current) => ({
      ...current,
      hero: {
        ...current.hero,
        slides: current.hero.slides.filter((_, i) => i !== index),
      },
    }));
  }

  function updatePanel(index, field, value) {
    setForm((current) => {
      const panels = [...current.residential.panels];
      panels[index] = {
        ...panels[index],
        [field]: value,
      };

      return {
        ...current,
        residential: {
          ...current.residential,
          panels,
        },
      };
    });
  }

  function addPanel() {
    setForm((current) => ({
      ...current,
      residential: {
        ...current.residential,
        panels: [...current.residential.panels, { ...emptyPanel }],
      },
    }));
  }

  function deletePanel(index) {
    if (!window.confirm("Delete this panel?")) return;

    setForm((current) => ({
      ...current,
      residential: {
        ...current.residential,
        panels: current.residential.panels.filter((_, i) => i !== index),
      },
    }));
  }

  async function saveHomepage() {
    try {
      setSaving(true);
      setError("");
      setMessage("");

      const payload = {
        enabled: form.enabled,

        hero: {
          ...form.hero,
          slides: form.hero.slides.map((slide, index) => ({
            ...slide,
            headingLines: Array.isArray(slide.headingLines)
              ? slide.headingLines
              : String(slide.headingLines || "")
                  .split("\n")
                  .filter(Boolean),
            stats: slide.stats || [],
            order: index + 1,
          })),
        },

      residential: {
  panels: form.residential.panels.slice(0, 2).map((panel, index) => ({
    heading: panel.heading || "",
    image: panel.image || "",
    buttonText: panel.buttonText || "Explore",
    buttonLink:
      panel.buttonLink ||
      (index === 0 ? "/services" : "/services/commercial-solutions"),
  })),
},
        circularReveal: form.circularReveal,
        servicesShowcase: form.servicesShowcase,
        brandPillars: form.brandPillars,
      };

      const response = await adminApi.homepage.update(payload);

      if (response?.success === false) {
        throw new Error(response.message || "Save failed.");
      }

      setMessage(
        response?.message || "Homepage content saved successfully."
      );
    } catch (err) {
      setError(err.message || "Unable to save homepage.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <FiRefreshCw className="animate-spin text-2xl text-red-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-red-600">
            WEBSITE CONTENT
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-gray-900 md:text-3xl">
            Homepage Management
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage homepage sections, images, content and buttons.
          </p>
        </div>

        <button
          type="button"
          onClick={saveHomepage}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C6382B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A92D27] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FiSave />
          {saving ? "Saving..." : "Save Homepage"}
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {message && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {message}
        </div>
      )}


        {/* TAB NAVIGATION */}
<div className="rounded-2xl border border-gray-200 bg-white p-3">
  <div className="flex gap-2 overflow-x-auto pb-1">
    {tabs.map((tab) => {
      const isActive = activeTab === tab.id;

      return (
        <button
          key={tab.id}
          type="button"
          onClick={() => setActiveTab(tab.id)}
          className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${
            isActive
              ? "bg-[#C6382B] text-white shadow-sm"
              : "bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          }`}
        >
          <span className={`text-xs ${isActive ? "text-white/70" : "text-gray-400"}`}>
            {tab.number}
          </span>
          {tab.label}
        </button>
      );
    })}
  </div>
</div>
<div className="min-h-[450px]">




  {activeTab === "overview" && (
  <Section
    title="Homepage Visibility"
    description="Control whether the homepage content is displayed."
  >
    <Toggle
      label="Enable homepage"
      checked={form.enabled}
      onChange={(value) =>
        setForm((current) => ({ ...current, enabled: value }))
      }
    />
  </Section>
)}

      {/* HERO */}
      {activeTab === "hero" && (
      <Section
        title="Hero Section"
        description="Manage background images, headings, statistics and CTA buttons."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Autoplay interval (milliseconds)"
            type="number"
            value={form.hero.autoplayMs}
            onChange={(value) =>
              updateSection("hero", "autoplayMs", Number(value))
            }
          />

          <Field
            label="Bottom-right button text"
            value={form.hero.exploreText}
            onChange={(value) =>
              updateSection("hero", "exploreText", value)
            }
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold text-gray-900">
            Hero Slides ({form.hero.slides.length})
          </h3>

          <button
            type="button"
            onClick={addSlide}
            className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white"
          >
            <FiPlus /> Add Slide
          </button>
        </div>

        {form.hero.slides.map((slide, index) => (
          <div
            key={slide._id || index}
            className="space-y-5 rounded-xl border border-gray-200 bg-gray-50 p-4 md:p-5"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-gray-800">
                Slide {index + 1}
              </h4>

              <button
                type="button"
                onClick={() => deleteSlide(index)}
                className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                aria-label={`Delete slide ${index + 1}`}
              >
                <FiTrash2 />
              </button>
            </div>

            <Toggle
              label="Show this slide"
              checked={slide.enabled !== false}
              onChange={(value) =>
                updateSlide(index, "enabled", value)
              }
            />

            <Field
              label="Heading lines (one line per row)"
              multiline
              value={(slide.headingLines || []).join("\n")}
              onChange={(value) =>
                updateSlide(
                  index,
                  "headingLines",
                  value.split("\n")
                )
              }
            />

            <Field
              label="Description"
              multiline
              value={slide.description}
              onChange={(value) =>
                updateSlide(index, "description", value)
              }
            />

            <ImageUploadField
  label={`Slide ${index + 1} background image`}
  value={slide.backgroundImage}
  onChange={(url) =>
    updateSlide(index, "backgroundImage", url)
  }
/>
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Button text"
                value={slide.buttonText}
                onChange={(value) =>
                  updateSlide(index, "buttonText", value)
                }
              />

              <Field
                label="Button link"
                value={slide.buttonLink}
                onChange={(value) =>
                  updateSlide(index, "buttonLink", value)
                }
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="text-sm font-semibold text-gray-800">
                  Statistics
                </h5>

                <button
                  type="button"
                  onClick={() =>
                    updateSlide(index, "stats", [
                      ...(slide.stats || []),
                      { value: "", label: "" },
                    ])
                  }
                  className="text-sm font-medium text-red-600"
                >
                  + Add statistic
                </button>
              </div>

              {(slide.stats || []).map((stat, statIndex) => (
                <div
                  key={statIndex}
                  className="grid gap-3 rounded-lg border border-gray-200 bg-white p-3 md:grid-cols-[1fr_2fr_auto]"
                >
                  <input
                    value={stat.value || ""}
                    placeholder="Value"
                    onChange={(e) => {
                      const stats = [...slide.stats];
                      stats[statIndex] = {
                        ...stats[statIndex],
                        value: e.target.value,
                      };
                      updateSlide(index, "stats", stats);
                    }}
                    className="min-w-0 rounded-lg border border-gray-200 px-3 py-2 text-sm"
                  />

                  <input
                    value={stat.label || ""}
                    placeholder="Label"
                    onChange={(e) => {
                      const stats = [...slide.stats];
                      stats[statIndex] = {
                        ...stats[statIndex],
                        label: e.target.value,
                      };
                      updateSlide(index, "stats", stats);
                    }}
                    className="min-w-0 rounded-lg border border-gray-200 px-3 py-2 text-sm"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      updateSlide(
                        index,
                        "stats",
                        slide.stats.filter((_, i) => i !== statIndex)
                      )
                    }
                    className="flex items-center justify-center rounded-lg p-2 text-red-600 hover:bg-red-50"
                    aria-label="Delete statistic"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        {!form.hero.slides.length && (
          <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            No hero slides yet. Add a slide or run the homepage seed script.
          </p>
        )}
      </Section>
)}
      {/* RESIDENTIAL / COMMERCIAL */}


{activeTab === "residential" && (
  <Section
    title="Residential & Commercial"
    description="Manage the images, headings and navigation buttons for both panels."
  >
    {form.residential.panels.slice(0, 2).map((panel, index) => (
      <div
        key={index}
        className="space-y-5 rounded-xl border border-gray-200 bg-gray-50 p-4 md:p-5"
      >
        <h3 className="font-semibold text-gray-900">
          {index === 0 ? "Residential Panel" : "Commercial Panel"}
        </h3>

        <Field
          label="Heading"
          value={panel.heading || ""}
          onChange={(value) =>
            updatePanel(index, "heading", value)
          }
        />

        <ImageUploadField
          label="Panel image"
          value={panel.image || ""}
          onChange={(url) =>
            updatePanel(index, "image", url)
          }
        />

        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Button text"
            value={panel.buttonText || ""}
            onChange={(value) =>
              updatePanel(index, "buttonText", value)
            }
          />

          <Field
            label="Button link"
            value={panel.buttonLink || ""}
            onChange={(value) =>
              updatePanel(index, "buttonLink", value)
            }
          />
        </div>
      </div>
    ))}
  </Section>
)}


      {/* CIRCULAR REVEAL */}
      {activeTab === "circular" && (
      <Section
        title="Circular Image Reveal"
        description="Manage its image, heading and description."
      >
        <Toggle
          label="Enable section"
          checked={form.circularReveal.enabled !== false}
          onChange={(value) =>
            updateSection("circularReveal", "enabled", value)
          }
        />

    <ImageUploadField
  label="Circular reveal image"
  value={form.circularReveal.image}
  onChange={(url) =>
    updateSection("circularReveal", "image", url)
  }
/>

        <Field
          label="Heading lines (one per row)"
          multiline
          value={(form.circularReveal.headingLines || []).join("\n")}
          onChange={(value) =>
            updateSection(
              "circularReveal",
              "headingLines",
              value.split("\n")
            )
          }
        />

        <Field
          label="Description"
          multiline
          value={form.circularReveal.description}
          onChange={(value) =>
            updateSection("circularReveal", "description", value)
          }
        />
      </Section>
)}
      {/* SERVICES SHOWCASE */}
      {activeTab === "services" && (
      <Section
        title="Services Showcase Content"
        description="Only section presentation is managed here. Actual services remain in the Services collection."
      >
        <Toggle
          label="Enable section"
          checked={form.servicesShowcase.enabled !== false}
          onChange={(value) =>
            updateSection("servicesShowcase", "enabled", value)
          }
        />

        <div className="grid gap-5 md:grid-cols-2">
          {[
            ["eyebrow", "Eyebrow"],
            ["heading", "Heading"],
            ["highlight", "Highlighted heading"],
            ["label", "Section label"],
            ["exploreText", "Button text"],
            ["exploreLink", "Button link"],
            ["bottomText", "Bottom text"],
          ].map(([field, label]) => (
            <Field
              key={field}
              label={label}
              value={form.servicesShowcase[field]}
              onChange={(value) =>
                updateSection("servicesShowcase", field, value)
              }
            />
          ))}
        </div>

        <Field
          label="Description"
          multiline
          value={form.servicesShowcase.description}
          onChange={(value) =>
            updateSection("servicesShowcase", "description", value)
          }
        />
      </Section>
)}
      {/* BRAND PILLARS */}
      {activeTab === "pillars" && (
      <Section
        title="Brand Pillars"
        description="The actual Protect, Secure, Style and Automate pillar content is managed in the existing Pillars section."
      >
        <Toggle
          label="Enable section"
          checked={form.brandPillars.enabled !== false}
          onChange={(value) =>
            updateSection("brandPillars", "enabled", value)
          }
        />

        <Field
          label="Section label"
          value={form.brandPillars.sectionLabel}
          onChange={(value) =>
            updateSection("brandPillars", "sectionLabel", value)
          }
        />
      </Section>
)}

</div>

      <div className="flex flex-col justify-end gap-3 sm:flex-row">
        <button
          type="button"
          onClick={loadHomepage}
          disabled={saving}
          className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          Reload
        </button>

        <button
          type="button"
          onClick={saveHomepage}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C6382B] px-7 py-3 text-sm font-semibold text-white hover:bg-[#A92D27] disabled:opacity-60"
        >
          <FiSave />
          {saving ? "Saving..." : "Save Homepage"}
        </button>
      </div>
    </div>
  );
}
