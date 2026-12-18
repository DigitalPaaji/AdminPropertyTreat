
"use client";

import { useEffect, useState } from "react";
import {
  FiSave,
  FiImage,
  FiPlus,
  FiTrash2,
  FiMapPin,
  FiInstagram,
  FiFacebook,
  FiLinkedin,
  FiGlobe,
  FiArrowUp,
  FiAlertCircle,
  FiCheck,
  FiRefreshCw,
  FiSettings,
} from "react-icons/fi";

import { adminApi } from "@/lib/api";

const DEFAULT_FOOTER = {
  brandDescription:
    "Smart Property Solutions for residential and commercial spaces. We bring protection, security, style and automation together under one roof.",

  tagline: ["Protect", "Secure", "Style", "Automate"],

  quickLinks: [
    { label: "Home", href: "/", order: 1, enabled: true },
    { label: "About", href: "/about", order: 2, enabled: true },
    { label: "Contact", href: "/contact", order: 3, enabled: true },
  ],

  contact: {
    location: "Canada",
    phone: "",
    email: "",
  },

  socialLinks: [],
  enabled: true,
};

const inputClass =
  "w-full rounded-xl border border-[#eae8e3] bg-white px-4 py-3 text-sm text-[#252321] outline-none transition placeholder:text-[#aaa49c] focus:border-[#c6382b]";

const labelClass =
  "mb-2 block text-xs font-semibold text-[#625e58]";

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

function TextInput({ label, value, onChange, placeholder, type = "text" }) {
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

// function ImageField({ label, value, onChange, onUpload, uploading }) {
//   return (
//     <div className="space-y-3">
//       <span className={labelClass}>{label}</span>

//       {value && (
//         <div className="relative flex min-h-32 items-center justify-center overflow-hidden rounded-xl border border-[#eae8e3] bg-[#f7f5f1] p-4">
//           <img
//             src={value}
//             alt={label}
//             className="max-h-44 max-w-full object-contain"
//           />
//         </div>
//       )}

//       <TextInput
//         label="Image URL"
//         value={value}
//         onChange={onChange}
//         placeholder="/uploads/image.webp or image URL"
//       />

//       <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#d9d3ca] px-4 py-4 text-sm font-semibold text-[#716d68] transition hover:border-[#c6382b] hover:bg-[#fff9f7] hover:text-[#c6382b]">
//         <FiImage size={17} />
//         {uploading ? "Uploading image..." : "Upload image"}
//         <input
//           type="file"
//           accept="image/*"
//           className="hidden"
//           disabled={uploading}
//           onChange={(e) => {
//             const file = e.target.files?.[0];
//             if (file) onUpload(file);
//             e.target.value = "";
//           }}
//         />
//       </label>
//     </div>
//   );
// }

// function getUploadedUrl(result) {
//   const data = result?.data;

//   if (typeof data === "string") return data;

//   if (Array.isArray(data)) {
//     const item = data[0];
//     return typeof item === "string"
//       ? item
//       : item?.url || item?.path || item?.location || "";
//   }

//   if (data && typeof data === "object") {
//     const item = data.images?.[0] || data.files?.[0] || data;

//     return typeof item === "string"
//       ? item
//       : item?.url || item?.path || item?.location || "";
//   }

//   return result?.url || result?.path || "";
// }

export default function FooterSettingsPage() {
  const [form, setForm] = useState(DEFAULT_FOOTER);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  // const [uploading, setUploading] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    async function loadFooter() {
      try {
        setLoading(true);
        setError("");

        const response = await adminApi.footer.get();
        const data = response.data || {};

        if (!active) return;

        setForm({
          ...DEFAULT_FOOTER,
          ...data,
          tagline: Array.isArray(data.tagline)
            ? data.tagline
            : DEFAULT_FOOTER.tagline,
          quickLinks: Array.isArray(data.quickLinks)
            ? data.quickLinks
            : DEFAULT_FOOTER.quickLinks,
          socialLinks: Array.isArray(data.socialLinks)
            ? data.socialLinks
            : [],
          contact: {
            ...DEFAULT_FOOTER.contact,
            ...(data.contact || {}),
          },
        });
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load footer settings.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadFooter();

    return () => {
      active = false;
    };
  }, []);

  const update = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const updateContact = (key, value) => {
    setForm((previous) => ({
      ...previous,
      contact: {
        ...previous.contact,
        [key]: value,
      },
    }));
  };

  // const uploadImage = async (file, key) => {
  //   setUploading(key);
  //   setError("");
  //   setSuccess("");

  //   try {
  //     const response = await adminApi.uploadImages([file]);
  //     const url = getUploadedUrl(response);

  //     if (!url) {
  //       throw new Error(
  //         "Upload succeeded but no image URL was returned. Check your upload API response."
  //       );
  //     }

  //     update(key, url);
  //     setSuccess("Image uploaded successfully.");
  //   } catch (err) {
  //     setError(err.message || "Image upload failed.");
  //   } finally {
  //     setUploading("");
  //   }
  // };

  const addTagline = () => {
    update("tagline", [...form.tagline, ""]);
  };

  const updateTagline = (index, value) => {
    update(
      "tagline",
      form.tagline.map((item, i) => (i === index ? value : item))
    );
  };

  const removeTagline = (index) => {
    update(
      "tagline",
      form.tagline.filter((_, i) => i !== index)
    );
  };

  const addQuickLink = () => {
    update("quickLinks", [
      ...form.quickLinks,
      {
        label: "",
        href: "",
        order: form.quickLinks.length + 1,
        enabled: true,
      },
    ]);
  };

  const updateQuickLink = (index, key, value) => {
    update(
      "quickLinks",
      form.quickLinks.map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      )
    );
  };

  const removeQuickLink = (index) => {
    update(
      "quickLinks",
      form.quickLinks.filter((_, i) => i !== index)
    );
  };

  const addSocialLink = () => {
    update("socialLinks", [
      ...form.socialLinks,
      {
        platform: "instagram",
        label: "",
        url: "",
        enabled: true,
      },
    ]);
  };

  const updateSocialLink = (index, key, value) => {
    update(
      "socialLinks",
      form.socialLinks.map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      )
    );
  };

  const removeSocialLink = (index) => {
    update(
      "socialLinks",
      form.socialLinks.filter((_, i) => i !== index)
    );
  };

  const handleSave = async (event) => {
    event.preventDefault();

if (saving) return;

    setError("");
    setSuccess("");

    if (
      form.quickLinks.some(
        (item) => item.enabled !== false && (!item.label.trim() || !item.href.trim())
      )
    ) {
      setError("Please complete the label and URL for every enabled Explore link.");
      return;
    }

    if (
      form.socialLinks.some(
        (item) => item.enabled !== false && (!item.platform || !item.url.trim())
      )
    ) {
      setError("Please complete the platform and URL for every enabled social link.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
  brandDescription: form.brandDescription.trim(),

  tagline: form.tagline
    .map((item) => item.trim())
    .filter(Boolean),

  quickLinks: form.quickLinks.map((item, index) => ({
    label: item.label.trim(),
    href: item.href.trim(),
    order: index + 1,
    enabled: item.enabled !== false,
  })),

  socialLinks: form.socialLinks.map((item) => ({
    platform: item.platform.toLowerCase(),
    label: item.label.trim(),
    url: item.url.trim(),
    enabled: item.enabled !== false,
  })),

  contact: {
    location: form.contact.location.trim(),
    phone: form.contact.phone.trim(),
    email: form.contact.email.trim(),
  },

  enabled: form.enabled !== false,
};

await adminApi.footer.update(payload);

setForm((previous) => ({
  ...previous,
  ...payload,
}));

setSuccess("Footer settings saved successfully.");

      await adminApi.footer.update(payload);

      setForm(payload);
      setSuccess("Footer settings saved successfully.");
    } catch (err) {
      setError(err.message || "Unable to save footer settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#e8c5bf] border-t-[#c6382b]" />
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSave}
      className="mx-auto w-full max-w-[1200px] space-y-6 pb-10"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#c6382b]">
            Website management
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-[#252321]">
            Footer Settings
          </h1>
          <p className="mt-2 text-sm text-[#85817c]">
            Manage the content, links, images and contact details displayed in your website footer.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#c6382b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a92d27] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiSave />
          {saving ? "Saving..." : "Save Changes"}
        </button>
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

      {/* Brand */}
     <Section
  title="Brand information"
  description="Manage the footer brand messaging and tagline."
  icon={FiGlobe}
>
  <TextArea
    label="Brand description"
    value={form.brandDescription}
    onChange={(v) => update("brandDescription", v)}
    rows={4}
  />

  <div>
    <div className="mb-3 flex items-center justify-between gap-3">
      <span className={labelClass}>Tagline items</span>

      <button
        type="button"
        onClick={addTagline}
        className="flex items-center gap-1 text-xs font-semibold text-[#c6382b]"
      >
        <FiPlus /> Add item
      </button>
    </div>

    <div className="grid gap-3 sm:grid-cols-2">
      {form.tagline.map((item, index) => (
        <div key={index} className="flex gap-2">
          <input
            value={item}
            onChange={(e) => updateTagline(index, e.target.value)}
            className={inputClass}
            placeholder="Tagline"
          />

          <button
            type="button"
            onClick={() => removeTagline(index)}
            className="shrink-0 rounded-xl border border-red-100 px-3 text-red-500 hover:bg-red-50"
            aria-label="Remove tagline"
          >
            <FiTrash2 />
          </button>
        </div>
      ))}
    </div>
  </div>
</Section>

      {/* Explore links */}
      <Section
        title="Explore links"
        description="Add, edit, remove and enable the navigation links displayed in the footer."
        icon={FiGlobe}
      >
        <div className="space-y-4">
          {form.quickLinks.map((item, index) => (
            <div
              key={item._id || index}
              className="rounded-xl border border-[#eae8e3] p-4"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#c6382b]">
                  LINK {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeQuickLink(index)}
                  className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700"
                >
                  <FiTrash2 /> Remove
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput
                  label="Link label"
                  value={item.label}
                  onChange={(v) => updateQuickLink(index, "label", v)}
                />
                <TextInput
                  label="Link URL"
                  value={item.href}
                  onChange={(v) => updateQuickLink(index, "href", v)}
                  placeholder="/about"
                />
              </div>

              <div className="mt-4">
                <Toggle
                  label="Show this link"
                  checked={item.enabled !== false}
                  onChange={(v) => updateQuickLink(index, "enabled", v)}
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addQuickLink}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#d9d3ca] px-4 py-4 text-sm font-semibold text-[#c6382b] hover:bg-[#fff9f7]"
        >
          <FiPlus /> Add Explore Link
        </button>
      </Section>

      {/* Contact */}
      <Section
        title="Contact information"
        description="Update the location, phone number and email address shown on the website."
        icon={FiMapPin}
      >
        <div className="grid gap-5 md:grid-cols-2">
          <TextInput
            label="Location"
            value={form.contact.location}
            onChange={(v) => updateContact("location", v)}
            placeholder="Canada"
          />

          <TextInput
            label="Phone number"
            value={form.contact.phone}
            onChange={(v) => updateContact("phone", v)}
            placeholder="+1..."
          />

          <div className="md:col-span-2">
            <TextInput
              label="Email address"
              type="email"
              value={form.contact.email}
              onChange={(v) => updateContact("email", v)}
              placeholder="info@example.com"
            />
          </div>
        </div>
      </Section>

      {/* Social */}
      <Section
        title="Social media links"
        description="Manage the social media icons and their destination URLs."
        icon={FiInstagram}
      >
        <div className="space-y-4">
          {form.socialLinks.map((item, index) => (
            <div
              key={item._id || index}
              className="rounded-xl border border-[#eae8e3] p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#c6382b]">
                  SOCIAL LINK {index + 1}
                </span>

                <button
                  type="button"
                  onClick={() => removeSocialLink(index)}
                  className="flex items-center gap-1 text-xs font-semibold text-red-500"
                >
                  <FiTrash2 /> Remove
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className={labelClass}>Platform</span>
                  <select
                    value={item.platform}
                    onChange={(e) =>
                      updateSocialLink(index, "platform", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="instagram">Instagram</option>
                    <option value="facebook">Facebook</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="youtube">YouTube</option>
                    <option value="tiktok">TikTok</option>
                    <option value="other">Other</option>
                  </select>
                </label>

                <TextInput
                  label="Display label"
                  value={item.label}
                  onChange={(v) => updateSocialLink(index, "label", v)}
                  placeholder="Instagram"
                />

                <div className="sm:col-span-2">
                  <TextInput
                    label="Profile URL"
                    value={item.url}
                    onChange={(v) => updateSocialLink(index, "url", v)}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="mt-4">
                <Toggle
                  label="Show this social link"
                  checked={item.enabled !== false}
                  onChange={(v) => updateSocialLink(index, "enabled", v)}
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addSocialLink}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#d9d3ca] px-4 py-4 text-sm font-semibold text-[#c6382b] hover:bg-[#fff9f7]"
        >
          <FiPlus /> Add Social Link
        </button>
      </Section>

      {/* Footer settings */}
  <Section
  title="Footer visibility"
  description="Control whether the footer appears on the public website."
  icon={FiSettings}
>
  <Toggle
    label="Enable footer"
    description="Turn the footer on or off across the website."
    checked={form.enabled !== false}
    onChange={(v) => update("enabled", v)}
  />
</Section>

      {/* Save */}
      <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#eae8e3] pt-5 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#eae8e3] px-5 py-3 text-sm font-semibold text-[#625e58] hover:bg-[#faf9f7]"
        >
          <FiRefreshCw />
          Reload saved settings
        </button>

        <button
          type="submit"
          disabled={saving}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#c6382b] px-7 py-3 text-sm font-semibold text-white hover:bg-[#a92d27] disabled:opacity-50"
        >
          <FiSave />
          {saving ? "Saving..." : "Save Footer Settings"}
        </button>
      </div>
    </form>
  );
}
