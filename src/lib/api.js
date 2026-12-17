
const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"
).replace(/\/+$/, "");

async function request(endpoint, options = {}) {
  const isFormData =
    typeof FormData !== "undefined" &&
    options.body instanceof FormData;

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...options.headers,
    },
    cache: "no-store",
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    throw new Error(
      result.message || `Request failed (${response.status})`
    );
  }

  return result;
}

const jsonRequest = (method, data) => ({
  method,
  body: JSON.stringify(data),
});

const createResourceApi = (resource) => ({
  list: () => request(`/admin/${resource}`),

  create: (data) =>
    request(`/admin/${resource}`, jsonRequest("POST", data)),

  update: (id, data) =>
    request(
      `/admin/${resource}/${id}`,
      jsonRequest("PUT", data)
    ),

  delete: (id) =>
    request(`/admin/${resource}/${id}`, {
      method: "DELETE",
    }),
});

// Public website API
export const publicApi = {
  getHomepage: () => request("/homepage"),
  getFooter: () => request("/footer"),
  getServices: () => request("/services"),
  getPillars: () => request("/pillars"),
};

// Alias used by the public website's existing imports:
// import { api } from "@/lib/api";
export const api = publicApi;

// Admin panel API
export const adminApi = {
  login: (data) =>
    request("/admin/auth/login", jsonRequest("POST", data)),

  verifyOtp: (data) =>
    request("/admin/auth/verify-otp", jsonRequest("POST", data)),

  resendOtp: (data) =>
    request("/admin/auth/resend-otp", jsonRequest("POST", data)),

  me: () => request("/admin/auth/me"),

  logout: () =>
    request("/admin/auth/logout", { method: "POST" }),

  footer: {
    get: () => request("/admin/footer"),

    update: (data) =>
      request("/admin/footer", jsonRequest("PUT", data)),
  },
about: {
  get: () => request("/about/admin"),

  update: (data) =>
    request("/about/admin", jsonRequest("PUT", data)),
},
  homepage: {
    get: () => request("/admin/homepage"),

    update: (data) =>
      request("/admin/homepage", jsonRequest("PUT", data)),
  },
contact: {
  get: () => request("/contact/admin"),

  update: (data) =>
    request("/contact/admin", jsonRequest("PUT", data)),

  getEnquiries: () =>
    request("/contact/admin/enquiries"),

  updateEnquiryStatus: (id, status) =>
    request(
      `/contact/admin/enquiries/${id}`,
      jsonRequest("PATCH", { status })
    ),

  deleteEnquiry: (id) =>
    request(`/contact/admin/enquiries/${id}`, {
      method: "DELETE",
    }),
},

  services: createResourceApi("services"),

  pillars: createResourceApi("pillars"),

  uploadImages: async (files) => {
    const formData = new FormData();

    Array.from(files).forEach((file) => {
      formData.append("images", file);
    });

    return request("/admin/upload", {
      method: "POST",
      body: formData,
    });
  },
};

export default API_URL;
