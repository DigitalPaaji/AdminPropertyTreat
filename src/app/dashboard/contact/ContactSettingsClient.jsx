
"use client";

import { useEffect, useState } from "react";
import { adminApi } from "@/lib/api";
import {
  FiSave,
  FiPlus,
  FiTrash2,
  FiRefreshCw,
  FiMessageSquare,
  FiSettings,
} from "react-icons/fi";

const defaultContact = {
  banner: {
    eyebrow: "PROPERTY TREAT CANADA",
    title: "Contact Us.",
    description: "",
    image: "",
  },
  intro: {
    eyebrow: "GET IN TOUCH",
    heading: "",
    description: "",
    secondaryDescription: "",
  },
  contactDetails: {
    phone: "",
    email: "",
    location: "",
    workingHours: "",
  },
  form: {
    eyebrow: "SEND AN ENQUIRY",
    title: "Get in Touch",
    description: "",
    submitLabel: "Send an Enquiry",
    successMessage: "",
    fields: [],
  },
  mapEmbedUrl: "",
  socialLinks: [],
  isPublished: true,
};

const inputClass =
  "w-full rounded-lg border border-[#E7E3DD] bg-white px-3 py-2.5 text-sm text-[#292725] outline-none transition focus:border-[#C6382B]";

const labelClass =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#77716C]";

function Field({ label, value, onChange, textarea = false }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {textarea ? (
        <textarea
          rows={3}
          className={inputClass}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className={inputClass}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="rounded-xl border border-[#EAE7E2] bg-white p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-[#292725]">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export default function AdminContactPage() {
  const [tab, setTab] = useState("settings");
  const [contact, setContact] = useState(defaultContact);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadSettings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await adminApi.contact.get();

      setContact({
        ...defaultContact,
        ...(response.data || {}),
        banner: {
          ...defaultContact.banner,
          ...(response.data?.banner || {}),
        },
        intro: {
          ...defaultContact.intro,
          ...(response.data?.intro || {}),
        },
        contactDetails: {
          ...defaultContact.contactDetails,
          ...(response.data?.contactDetails || {}),
        },
        form: {
          ...defaultContact.form,
          ...(response.data?.form || {}),
          fields: response.data?.form?.fields || [],
        },
        socialLinks: response.data?.socialLinks || [],
      });
    } catch (err) {
      setError(err.message || "Unable to load Contact settings.");
    } finally {
      setLoading(false);
    }
  };

  const loadEnquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await adminApi.contact.getEnquiries();
      setEnquiries(response.data || []);
    } catch (err) {
      setError(err.message || "Unable to load enquiries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const updateSection = (section, key, value) => {
    setContact((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [key]: value,
      },
    }));
  };

  const updateField = (index, key, value) => {
    setContact((previous) => {
      const fields = [...previous.form.fields];
      fields[index] = {
        ...fields[index],
        [key]: value,
      };

      return {
        ...previous,
        form: {
          ...previous.form,
          fields,
        },
      };
    });
  };

  const addField = () => {
    setContact((previous) => ({
      ...previous,
      form: {
        ...previous.form,
        fields: [
          ...previous.form.fields,
          {
            name: `custom_${Date.now()}`,
            label: "New Field",
            type: "text",
            placeholder: "",
            required: false,
            enabled: true,
            options: [],
            order: previous.form.fields.length,
          },
        ],
      },
    }));
  };

  const removeField = (index) => {
    setContact((previous) => ({
      ...previous,
      form: {
        ...previous.form,
        fields: previous.form.fields.filter((_, i) => i !== index),
      },
    }));
  };

  const addSocial = () => {
    setContact((previous) => ({
      ...previous,
      socialLinks: [
        ...previous.socialLinks,
        {
          name: "Instagram",
          href: "",
          icon: "instagram",
          enabled: true,
        },
      ],
    }));
  };

  const updateSocial = (index, key, value) => {
    setContact((previous) => {
      const socialLinks = [...previous.socialLinks];
      socialLinks[index] = {
        ...socialLinks[index],
        [key]: value,
      };

      return { ...previous, socialLinks };
    });
  };

  const removeSocial = (index) => {
    setContact((previous) => ({
      ...previous,
      socialLinks: previous.socialLinks.filter((_, i) => i !== index),
    }));
  };

  const saveSettings = async () => {
    try {
      setSaving(true);
      setMessage("");
      setError("");

      const payload = {
        ...contact,
        form: {
          ...contact.form,
          fields: contact.form.fields.map((field, index) => ({
            ...field,
            order: index,
            options:
              field.type === "select"
                ? (Array.isArray(field.options)
                    ? field.options
                    : []
                  ).filter(Boolean)
                : [],
          })),
        },
      };

      const response = await adminApi.contact.update(payload);

      setContact((previous) => ({
        ...previous,
        ...(response.data || {}),
      }));

      setMessage(response.message || "Contact settings saved successfully.");
    } catch (err) {
      setError(err.message || "Unable to save settings.");
    } finally {
      setSaving(false);
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await adminApi.contact.updateEnquiryStatus(id, status);
      setEnquiries((previous) =>
        previous.map((item) =>
          item._id === id ? { ...item, status } : item
        )
      );
    } catch (err) {
      setError(err.message || "Unable to update enquiry.");
    }
  };

  const deleteEnquiry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) {
      return;
    }

    try {
      await adminApi.contact.deleteEnquiry(id);
      setEnquiries((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (err) {
      setError(err.message || "Unable to delete enquiry.");
    }
  };

  const openEnquiries = () => {
    setTab("enquiries");
    loadEnquiries();
  };

  if (loading && tab === "settings") {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-[#77716C]">
        Loading Contact settings...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F3] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6382B]">
              WEBSITE MANAGEMENT
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-[#292725] sm:text-3xl">
              Contact Page
            </h1>
            <p className="mt-2 text-sm text-[#77716C]">
              Manage contact information, enquiry form and customer messages.
            </p>
          </div>

          <button
            onClick={tab === "settings" ? loadSettings : loadEnquiries}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5E1DB] bg-white px-4 py-2.5 text-sm font-medium"
          >
            <FiRefreshCw />
            Refresh
          </button>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => {
              setTab("settings");
              loadSettings();
            }}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold ${
              tab === "settings"
                ? "bg-[#292725] text-white"
                : "border border-[#E5E1DB] bg-white text-[#55514B]"
            }`}
          >
            <FiSettings />
            Page Settings
          </button>

          <button
            onClick={openEnquiries}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold ${
              tab === "enquiries"
                ? "bg-[#292725] text-white"
                : "border border-[#E5E1DB] bg-white text-[#55514B]"
            }`}
          >
            <FiMessageSquare />
            Enquiries
          </button>
        </div>

        {message && (
          <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {tab === "settings" ? (
          <div className="space-y-5">
            <Section title="Page Banner">
              <Field
                label="Eyebrow"
                value={contact.banner.eyebrow}
                onChange={(v) => updateSection("banner", "eyebrow", v)}
              />
              <Field
                label="Banner Title"
                value={contact.banner.title}
                onChange={(v) => updateSection("banner", "title", v)}
              />
              <Field
                label="Banner Description"
                textarea
                value={contact.banner.description}
                onChange={(v) => updateSection("banner", "description", v)}
              />
              <Field
                label="Banner Image URL / Upload Path"
                value={contact.banner.image}
                onChange={(v) => updateSection("banner", "image", v)}
              />
            </Section>

            <Section title="Introduction">
              <Field
                label="Eyebrow"
                value={contact.intro.eyebrow}
                onChange={(v) => updateSection("intro", "eyebrow", v)}
              />
              <Field
                label="Heading"
                value={contact.intro.heading}
                onChange={(v) => updateSection("intro", "heading", v)}
              />
              <Field
                label="Description"
                textarea
                value={contact.intro.description}
                onChange={(v) => updateSection("intro", "description", v)}
              />
              <Field
                label="Secondary Description"
                textarea
                value={contact.intro.secondaryDescription}
                onChange={(v) =>
                  updateSection("intro", "secondaryDescription", v)
                }
              />
            </Section>

            <Section title="Contact Information">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Phone"
                  value={contact.contactDetails.phone}
                  onChange={(v) =>
                    updateSection("contactDetails", "phone", v)
                  }
                />
                <Field
                  label="Email"
                  value={contact.contactDetails.email}
                  onChange={(v) =>
                    updateSection("contactDetails", "email", v)
                  }
                />
                <Field
                  label="Service Area"
                  value={contact.contactDetails.location}
                  onChange={(v) =>
                    updateSection("contactDetails", "location", v)
                  }
                />
                <Field
                  label="Availability / Working Hours"
                  value={contact.contactDetails.workingHours}
                  onChange={(v) =>
                    updateSection("contactDetails", "workingHours", v)
                  }
                />
              </div>
            </Section>

            <Section title="Enquiry Form Content">
              <Field
                label="Eyebrow"
                value={contact.form.eyebrow}
                onChange={(v) => updateSection("form", "eyebrow", v)}
              />
              <Field
                label="Form Title"
                value={contact.form.title}
                onChange={(v) => updateSection("form", "title", v)}
              />
              <Field
                label="Description"
                textarea
                value={contact.form.description}
                onChange={(v) => updateSection("form", "description", v)}
              />
              <Field
                label="Submit Button Label"
                value={contact.form.submitLabel}
                onChange={(v) => updateSection("form", "submitLabel", v)}
              />
              <Field
                label="Success Message"
                textarea
                value={contact.form.successMessage}
                onChange={(v) => updateSection("form", "successMessage", v)}
              />
            </Section>

            <Section title="Contact Form Fields">
              <div className="space-y-4">
                {contact.form.fields.map((field, index) => (
                  <div
                    key={field._id || field.name || index}
                    className="rounded-xl border border-[#EAE7E2] bg-[#FAF9F7] p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#292725]">
                        Field {index + 1}
                      </h3>
                      <button
                        onClick={() => removeField(index)}
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        aria-label="Remove field"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field
                        label="Field Name (API key)"
                        value={field.name}
                        onChange={(v) => updateField(index, "name", v)}
                      />
                      <Field
                        label="Label"
                        value={field.label}
                        onChange={(v) => updateField(index, "label", v)}
                      />
                      <Field
                        label="Placeholder"
                        value={field.placeholder}
                        onChange={(v) =>
                          updateField(index, "placeholder", v)
                        }
                      />

                      <div>
                        <label className={labelClass}>Field Type</label>
                        <select
                          className={inputClass}
                          value={field.type}
                          onChange={(e) =>
                            updateField(index, "type", e.target.value)
                          }
                        >
                          {["text", "email", "tel", "select", "textarea"].map(
                            (type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    </div>

                    {field.type === "select" && (
                      <div className="mt-3">
                        <label className={labelClass}>
                          Options (one per line)
                        </label>
                        <textarea
                          rows={4}
                          className={inputClass}
                          value={(field.options || []).join("\n")}
                          onChange={(e) =>
                            updateField(
                              index,
                              "options",
                              e.target.value
                                .split("\n")
                                .map((v) => v.trim())
                                .filter(Boolean)
                            )
                          }
                        />
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap gap-5">
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) =>
                            updateField(index, "required", e.target.checked)
                          }
                        />
                        Required
                      </label>

                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={field.enabled !== false}
                          onChange={(e) =>
                            updateField(index, "enabled", e.target.checked)
                          }
                        />
                        Enabled
                      </label>
                    </div>
                  </div>
                ))}

                <button
                  onClick={addField}
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#C6382B] px-4 py-3 text-sm font-semibold text-[#C6382B]"
                >
                  <FiPlus />
                  Add Form Field
                </button>
              </div>
            </Section>

            <Section title="Google Maps">
              <Field
                label="Google Maps Embed URL"
                value={contact.mapEmbedUrl}
                onChange={(v) =>
                  setContact((p) => ({ ...p, mapEmbedUrl: v }))
                }
              />
              <p className="text-xs text-[#89847E]">
                Paste the Google Maps embed URL, not the regular share link.
                Leave blank to hide the map.
              </p>
            </Section>

            <Section title="Social Media Links">
              {contact.socialLinks.map((social, index) => (
                <div
                  key={social._id || index}
                  className="grid gap-3 rounded-lg border border-[#EAE7E2] p-3 sm:grid-cols-[1fr_1fr_150px_auto]"
                >
                  <input
                    className={inputClass}
                    placeholder="Name"
                    value={social.name}
                    onChange={(e) =>
                      updateSocial(index, "name", e.target.value)
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Profile URL"
                    value={social.href}
                    onChange={(e) =>
                      updateSocial(index, "href", e.target.value)
                    }
                  />
                  <select
                    className={inputClass}
                    value={social.icon}
                    onChange={(e) =>
                      updateSocial(index, "icon", e.target.value)
                    }
                  >
                    <option value="instagram">Instagram</option>
                    <option value="facebook">Facebook</option>
                    <option value="linkedin">LinkedIn</option>
                  </select>
                  <button
                    onClick={() => removeSocial(index)}
                    className="flex items-center justify-center rounded-lg p-2 text-red-600 hover:bg-red-50"
                  >
                    <FiTrash2 />
                  </button>

                  <label className="flex items-center gap-2 text-xs sm:col-span-4">
                    <input
                      type="checkbox"
                      checked={social.enabled !== false}
                      onChange={(e) =>
                        updateSocial(index, "enabled", e.target.checked)
                      }
                    />
                    Enabled
                  </label>
                </div>
              ))}

              <button
                onClick={addSocial}
                className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#C6382B] px-4 py-3 text-sm font-semibold text-[#C6382B]"
              >
                <FiPlus />
                Add Social Link
              </button>
            </Section>

            <Section title="Publishing">
              <label className="flex items-center gap-3 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={contact.isPublished}
                  onChange={(e) =>
                    setContact((p) => ({
                      ...p,
                      isPublished: e.target.checked,
                    }))
                  }
                />
                Publish Contact page
              </label>
            </Section>

            <div className="sticky bottom-4 flex justify-end">
              <button
                onClick={saveSettings}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-[#C6382B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#A92D27] disabled:opacity-60"
              >
                <FiSave />
                {saving ? "Saving..." : "Save Contact Settings"}
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-[#EAE7E2] bg-white">
            {loading ? (
              <p className="p-8 text-sm text-[#77716C]">
                Loading enquiries...
              </p>
            ) : enquiries.length === 0 ? (
              <div className="p-12 text-center">
                <FiMessageSquare className="mx-auto mb-3 text-3xl text-[#B8B2AA]" />
                <p className="font-semibold text-[#292725]">
                  No enquiries yet
                </p>
                <p className="mt-1 text-sm text-[#89847E]">
                  Submitted contact form messages will appear here.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#EAE7E2]">
                {enquiries.map((item) => (
                  <article key={item._id} className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-[#292725]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm text-[#77716C]">
                          {item.email}
                          {item.phone ? ` · ${item.phone}` : ""}
                        </p>
                        <p className="mt-3 text-sm font-medium text-[#292725]">
                          {item.subject}
                        </p>
                        {item.service && (
                          <p className="mt-1 text-xs text-[#C6382B]">
                            {item.service}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => deleteEnquiry(item._id)}
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        title="Delete enquiry"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#66615B]">
                      {item.message}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EDE8] pt-4">
                      <span className="text-xs text-[#89847E]">
                        {new Date(item.createdAt).toLocaleString()}
                      </span>

                      <select
                        className={`${inputClass} max-w-[180px]`}
                        value={item.status}
                        onChange={(e) =>
                          changeStatus(item._id, e.target.value)
                        }
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="follow-up">Follow-up</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
