
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  FiGrid,
  FiLayers,
  FiShield,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiExternalLink,
  FiEdit3,
  FiGlobe,
} from "react-icons/fi";

import { adminApi } from "@/lib/api";

const navigation = [
  {
    label: "OVERVIEW",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: FiGrid },
    ],
  },
  {
    label: "WEBSITE CONTENT",
    items: [
      { title: "Services", href: "/dashboard/services", icon: FiLayers },
      { title: "Pillars", href: "/dashboard/pillars", icon: FiShield },
      { title: "Footer", href: "/dashboard/footer", icon: FiEdit3 },
      { title: "Homepage", href: "/dashboard/homepage", icon: FiGlobe },
      { title: "Contact", href: "/dashboard/contact", icon: FiShield },


    ],
  },
  // {
  //   label: "CONFIGURATION",
  //   items: [
  //     { title: "Settings", href: "/dashboard/settings", icon: FiSettings },
  //   ],
  // },
];

export default function AdminShell({ children, admin }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const logout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await adminApi.logout();
      router.replace("/login");
    } catch {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f5f2]">
      {mobileOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#eae8e3] bg-white transition-transform lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[82px] items-center justify-between border-b border-[#eae8e3] px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c6382b] font-bold text-white">
              PT
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide">PROPERTY TREAT</p>
              <p className="text-[10px] tracking-[.22em] text-[#85817c]">
                ADMINISTRATION
              </p>
            </div>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
          {navigation.map((group) => (
            <div key={group.label}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[.2em] text-[#a09b95]">
                {group.label}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                        active
                          ? "bg-[#f9eae7] text-[#c6382b]"
                          : "text-[#69655f] hover:bg-[#f6f5f2] hover:text-[#242321]"
                      }`}
                    >
                      <Icon size={18} />
                      {item.title}
                      {active && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#c6382b]" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-[#eae8e3] p-4">
          <a
            href="http://localhost:3000"
            target="_blank"
            rel="noreferrer"
            className="mb-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#69655f] hover:bg-[#f6f5f2]"
          >
            <FiExternalLink />
            View Website
          </a>

          <div className="flex items-center gap-3 rounded-xl bg-[#f6f5f2] p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f0d9d5] text-sm font-bold text-[#a92d27]">
              {admin?.email?.[0]?.toUpperCase() || "A"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">Administrator</p>
              <p className="truncate text-[10px] text-[#85817c]">
                {admin?.email}
              </p>
            </div>

            <button
              onClick={logout}
              disabled={loggingOut}
              title="Logout"
              className="text-[#85817c] hover:text-[#c6382b]"
            >
              <FiLogOut />
            </button>
          </div>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#eae8e3] bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              className="text-xl lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <FiMenu />
            </button>

            <div>
              <p className="text-sm font-semibold">Management Workspace</p>
              <p className="text-xs text-[#85817c]">
                Property Treat Canada
              </p>
            </div>
          </div>

          <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-[11px] font-medium text-green-700">
            Admin session active
          </span>
        </header>

        <main className="mx-auto max-w-[1500px] p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
