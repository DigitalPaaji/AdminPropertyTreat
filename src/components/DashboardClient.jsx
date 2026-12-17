
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  FiLayers,
  FiShield,
  FiArrowUpRight,
  FiGlobe,
  FiRefreshCw,
  FiAlertCircle,
} from "react-icons/fi";

import { adminApi } from "@/lib/api";

export default function DashboardClient() {
  const [services, setServices] = useState([]);
  const [pillars, setPillars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
const [serviceResult, pillarResult] = await Promise.all([
  adminApi.services.list(),
  adminApi.pillars.list(),
]);

      const serviceData = Array.isArray(serviceResult.data)
        ? serviceResult.data
        : [];

      const pillarData = Array.isArray(pillarResult.data)
        ? pillarResult.data
        : [];

      setServices(serviceData);
      setPillars(pillarData);
    } catch (err) {
      setError(err.message || "Unable to load dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const stats = [
    {
      label: "Total Services",
      value: services.length,
      icon: FiLayers,
      detail: "Service divisions",
    },
    {
      label: "Total Pillars",
      value: pillars.length,
      icon: FiShield,
      detail: "Property solution categories",
    },
    {
      label: "Active Services",
      value: services.filter((item) => item.enabled !== false).length,
      icon: FiGlobe,
      detail: "Visible on website",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[.2em] text-[#c6382b]">
            OVERVIEW
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-[#252321]">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-[#85817c]">
            Manage your Property Treat website content.
          </p>
        </div>

        <button
          onClick={loadData}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-[#eae8e3] bg-white px-4 py-3 text-sm font-medium transition hover:border-[#c6382b] hover:text-[#c6382b] disabled:opacity-50"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <FiAlertCircle />
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.label} className="admin-card p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#85817c]">
                  {stat.label}
                </span>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f9eae7] text-[#c6382b]">
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-5 text-4xl font-semibold text-[#252321]">
                {loading ? "—" : stat.value}
              </p>

              <p className="mt-2 text-xs text-[#85817c]">
                {stat.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Management cards */}
      <div className="grid gap-5 xl:grid-cols-2">

        {/* Services */}
        <div className="admin-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold tracking-widest text-[#c6382b]">
                CONTENT MANAGEMENT
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Services
              </h2>
            </div>

            <FiLayers className="text-2xl text-[#c6382b]" />
          </div>

          <p className="mt-3 text-sm leading-6 text-[#85817c]">
            Manage service descriptions, images, offerings,
            categories and website visibility.
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-[#eae8e3] pt-5">
            <span className="text-sm font-semibold">
              {loading ? "Loading..." : `${services.length} services`}
            </span>

            <Link
              href="/dashboard/services"
              className="flex items-center gap-2 text-sm font-semibold text-[#c6382b] hover:gap-3"
            >
              Manage Services <FiArrowUpRight />
            </Link>
          </div>
        </div>

        {/* Pillars */}
        <div className="admin-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold tracking-widest text-[#c6382b]">
                CONTENT MANAGEMENT
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Pillars
              </h2>
            </div>

            <FiShield className="text-2xl text-[#c6382b]" />
          </div>

          <p className="mt-3 text-sm leading-6 text-[#85817c]">
            Manage Protect, Secure, Style and Automate,
            including their descriptions and images.
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-[#eae8e3] pt-5">
            <span className="text-sm font-semibold">
              {loading ? "Loading..." : `${pillars.length} pillars`}
            </span>

            <Link
              href="/dashboard/pillars"
              className="flex items-center gap-2 text-sm font-semibold text-[#c6382b] hover:gap-3"
            >
              Manage Pillars <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </div>

      {/* Services overview */}
      <div className="admin-card p-6">
        <p className="text-xs font-bold tracking-widest text-[#c6382b]">
          WEBSITE CONTENT
        </p>

        <h2 className="mt-2 text-lg font-semibold">
          Current service divisions
        </h2>

        {loading ? (
          <p className="mt-5 text-sm text-[#85817c]">
            Loading services...
          </p>
        ) : services.length ? (
          <div className="mt-5 divide-y divide-[#eae8e3]">
            {services.map((service) => (
              <div
                key={service._id || service.slug}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <p className="text-sm font-semibold">
                    {service.title || service.name}
                  </p>

                  <p className="mt-1 text-xs text-[#85817c]">
                    {service.category || service.pillar || "Service"}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                    service.enabled === false
                      ? "bg-gray-100 text-gray-500"
                      : "bg-green-50 text-green-700"
                  }`}
                >
                  {service.enabled === false ? "Disabled" : "Active"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-5 text-sm text-[#85817c]">
            No services found. Check your backend seed data.
          </p>
        )}
      </div>

    </div>
  );
}
