
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiPlus,
  FiSearch,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiRefreshCw,
  FiLayers,
  FiShield,
  FiX,
  FiAlertTriangle,
  FiCheckCircle,
  FiImage,
} from "react-icons/fi";
import { adminApi } from "@/lib/api";

const CONFIG = {
  services: {
    title: "Services",
    description: "Manage all residential and commercial services.",
    singular: "Service",
    icon: FiLayers,
    base: "/dashboard/services",
    api: adminApi.services,
    name: (item) => item.title || item.name || "Untitled service",
    subtitle: (item) => item.category || item.pillar || "Service",
  },
  pillars: {
    title: "Pillars",
    description: "Manage Protect, Secure, Style and Automate.",
    singular: "Pillar",
    icon: FiShield,
    base: "/dashboard/pillars",
    api: adminApi.pillars,
    name: (item) => item.name || item.id || "Untitled pillar",
    subtitle: (item) => item.id || "Pillar",
  },
};

export default function ContentManager({ resource = "services" }) {
  const router = useRouter();
  const config = CONFIG[resource];
    if (!config) return null;

  
  const Icon = config.icon;

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await config.api.list();
      setRecords(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err.message || `Unable to load ${config.title.toLowerCase()}.`);
    } finally {
      setLoading(false);
    }
  }, [config]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        [
          item.title,
          item.name,
          item.slug,
          item.id,
          item.category,
          item.pillar,
        ].some((value) => String(value || "").toLowerCase().includes(query));

      const enabled = item.enabled !== false;

      const matchesFilter =
        filter === "all" ||
        (filter === "active" && enabled) ||
        (filter === "disabled" && !enabled);

      return matchesSearch && matchesFilter;
    });
  }, [records, search, filter]);

  const handleDelete = async () => {
    if (!deleting?._id) return;

    setDeleteLoading(true);
    setError("");

    try {
      await config.api.delete(deleting._id);

      setRecords((previous) =>
        previous.filter((item) => item._id !== deleting._id)
      );

      setDeleting(null);
      setNotice(`${config.singular} deleted successfully.`);

    } catch (err) {
      setError(err.message || "Unable to delete record.");
    } finally {
      setDeleteLoading(false);
    }
  };


  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[.2em] text-[#c6382b]">
            <Icon size={15} />
            CONTENT MANAGEMENT
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[#252321]">
            {config.title}
          </h1>

          <p className="mt-2 text-sm text-[#85817c]">
            {config.description}
          </p>
        </div>

        <Link
          href={`${config.base}/new`}
          className="flex items-center gap-2 rounded-xl bg-[#c6382b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#a92d27]"
        >
          <FiPlus size={17} />
          Add {config.singular}
        </Link>
      </div>

      {/* Notifications */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <span>{error}</span>
          <button onClick={() => setError("")}>
            <FiX />
          </button>
        </div>
      )}

      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          <span className="flex items-center gap-2">
            <FiCheckCircle /> {notice}
          </span>
          <button onClick={() => setNotice("")}>
            <FiX />
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total records", value: records.length },
          {
            label: "Published",
            value: records.filter((item) => item.enabled !== false).length,
          },
          {
            label: "Disabled",
            value: records.filter((item) => item.enabled === false).length,
          },
        ].map((stat) => (
          <div key={stat.label} className="admin-card p-5">
            <p className="text-sm text-[#85817c]">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold text-[#252321]">
              {loading ? "—" : stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search and filter */}
      <div className="admin-card flex flex-col gap-4 p-4 sm:flex-row">
        <div className="relative flex-1">
          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a09b94]"
            size={18}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${config.title.toLowerCase()}...`}
            className="w-full rounded-xl border border-[#eae8e3] bg-[#faf9f7] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#c6382b]"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-[#eae8e3] bg-white px-4 py-3 text-sm outline-none focus:border-[#c6382b]"
        >
          <option value="all">All records</option>
          <option value="active">Published</option>
          <option value="disabled">Disabled</option>
        </select>

        <button
          onClick={loadRecords}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#eae8e3] px-4 py-3 text-sm font-medium hover:border-[#c6382b] hover:text-[#c6382b] disabled:opacity-50"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Records */}
      <div className="admin-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#eae8e3] px-6 py-5">
          <div>
            <h2 className="font-semibold text-[#252321]">
              All {config.title}
            </h2>
            <p className="mt-1 text-xs text-[#85817c]">
              {filteredRecords.length} records found
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-52 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#e8c5bf] border-t-[#c6382b]" />
          </div>
        ) : filteredRecords.length ? (
          <div className="divide-y divide-[#eae8e3]">
            {filteredRecords.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-4 px-5 py-5 transition hover:bg-[#faf9f7] sm:flex-row sm:items-center sm:px-6"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f9eae7] text-[#c6382b]">
                    {(item.image || item.images?.[0] || item.cardMedia?.defaultImage) ? (
                      <img
                        src={
                          item.image ||
                          item.images?.[0] ||
                          item.cardMedia?.defaultImage
                        }
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <FiImage size={22} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#252321]">
                      {config.name(item)}
                    </p>

                    <p className="mt-1 truncate text-xs text-[#85817c]">
                      {config.subtitle(item)}
                    </p>

                    <p className="mt-1 truncate text-[11px] text-[#aaa49c]">
                      {resource === "services"
                        ? `/${item.slug || ""}`
                        : item.id || item._id}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                  <span
                    className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                      item.enabled === false
                        ? "bg-gray-100 text-gray-500"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {item.enabled === false ? "Disabled" : "Published"}
                  </span>

                  <button
                    onClick={() => router.push(`${config.base}/${item._id}`)}
                    title="View"
                    className="rounded-lg border border-[#eae8e3] p-2.5 text-[#716d68] hover:border-[#c6382b] hover:text-[#c6382b]"
                  >
                    <FiEye size={16} />
                  </button>

                  <button
                    onClick={() =>
                      router.push(`${config.base}/${item._id}/edit`)
                    }
                    title="Edit"
                    className="rounded-lg border border-[#eae8e3] p-2.5 text-[#716d68] hover:border-[#c6382b] hover:text-[#c6382b]"
                  >
                    <FiEdit2 size={16} />
                  </button>

                  <button
                    onClick={() => setDeleting(item)}
                    title="Delete"
                    className="rounded-lg border border-red-100 p-2.5 text-red-500 hover:bg-red-50"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-20 text-center">
            <Icon className="mx-auto text-3xl text-[#c8c2ba]" />
            <p className="mt-4 font-semibold text-[#252321]">
              No {config.title.toLowerCase()} found
            </p>
            <p className="mt-2 text-sm text-[#85817c]">
              Try another search or create a new record.
            </p>
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {deleting && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4 backdrop-blur-[3px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !deleteLoading) {
              setDeleting(null);
            }
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <FiAlertTriangle size={22} />
            </div>

            <h3 className="mt-5 text-xl font-semibold text-[#252321]">
              Delete {config.singular}?
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#85817c]">
              You are about to permanently delete{" "}
              <strong className="text-[#252321]">
                {config.name(deleting)}
              </strong>
              . This action cannot be undone.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                disabled={deleteLoading}
                onClick={() => setDeleting(null)}
                className="rounded-xl border border-[#eae8e3] px-5 py-3 text-sm font-semibold hover:bg-[#faf9f7] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                disabled={deleteLoading}
                onClick={handleDelete}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleteLoading ? "Deleting..." : "Delete permanently"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
