
"use client";

import ContentManager from "@/components/admin/ContentManager";
import { adminApi } from "@/lib/api";

const fields = [
  {
    name: "title",
    label: "Service Title",
    required: true,
    placeholder: "CCTV Camera Installation",
  },
  {
    name: "slug",
    label: "URL Slug",
    required: true,
    placeholder: "cctv-camera-installation",
  },
  {
    name: "category",
    label: "Category",
    placeholder: "Residential / Commercial",
  },
  {
    name: "pillar",
    label: "Pillar",
    placeholder: "Protect / Secure / Style / Automate",
  },
  {
    name: "shortDescription",
    label: "Short Description",
    type: "textarea",
    required: true,
    rows: 3,
  },
  {
    name: "description",
    label: "Full Description",
    type: "textarea",
    rows: 6,
  },
  {
    name: "image",
    label: "Main Image URL",
    placeholder: "/uploads/services/example.webp",
    help: "Enter the image URL. File upload can be integrated separately.",
  },
  {
    name: "order",
    label: "Display Order",
    type: "number",
  },
  {
    name: "enabled",
    label: "Website Visibility",
    type: "checkbox",
    description: "Show this service on the public website",
  },
];

const defaults = {
  title: "",
  slug: "",
  category: "",
  pillar: "",
  shortDescription: "",
  description: "",
  image: "",
  order: 0,
  enabled: true,
};

export default function ServicesPage() {
  return (
    <ContentManager
      title="Services"
      singular="Service"
      description="Create, edit and manage residential and commercial services."
      api={adminApi.services}
      fields={fields}
      defaults={defaults}
    />
  );
}
