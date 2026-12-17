
"use client";

import { useEffect, useMemo, useState } from "react";
import { FiSearch, FiCheck } from "react-icons/fi";
import { adminApi } from "@/lib/api";

export default function ServiceRelationshipEditor({
  selected = [],
  onChange,
  readOnly = false,
}) {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    adminApi.services.list()
      .then((result) => {
        if (active) {
          setServices(result.data || []);
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const selectedIds = selected.map((item) =>
    typeof item === "object" ? String(item._id) : String(item)
  );

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();

    return services.filter((service) =>
      !query ||
      `${service.title} ${service.category} ${service.slug}`
        .toLowerCase()
        .includes(query)
    );
  }, [services, search]);

  const toggle = (id) => {
    if (readOnly) return;

    const next = selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];

    onChange(next);
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#99938b]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search services..."
          className="w-full rounded-xl border border-[#eae8e3] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#c6382b]"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      {loading ? (
        <p className="text-sm text-[#85817c]">Loading services...</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((service) => {
            const id = String(service._id);
            const checked = selectedIds.includes(id);

            return (
              <button
                key={id}
                type="button"
                disabled={readOnly}
                onClick={() => toggle(id)}
                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                  checked
                    ? "border-[#c6382b] bg-[#fff8f6]"
                    : "border-[#eae8e3] hover:border-[#c6382b]"
                }`}
              >
                <img
                  src={service.image || "/images/placeholder.webp"}
                  alt=""
                  className="h-12 w-12 rounded-lg object-cover"
                />

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">
                    {service.title}
                  </span>
                  <span className="mt-1 block text-xs text-[#85817c]">
                    {service.category || service.pillar}
                  </span>
                </span>

                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  checked
                    ? "border-[#c6382b] bg-[#c6382b] text-white"
                    : "border-[#d8d4cd]"
                }`}>
                  {checked && <FiCheck size={12} />}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <p className="text-xs text-[#85817c]">
        {selectedIds.length} services selected
      </p>
    </div>
  );
}
