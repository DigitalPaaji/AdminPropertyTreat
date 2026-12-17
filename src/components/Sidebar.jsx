
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FiGrid,
  FiLayers,
  FiShield,
  FiGlobe,
  FiSettings,
  FiLogOut,
  FiChevronRight,
  FiX,FiEdit3,
} from "react-icons/fi";

const navigation = [
  {
    label: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: FiGrid,
      },
    ],
  },
  {
    label: "CONTENT MANAGEMENT",
    items: [
      {
        name: "Services",
        href: "/dashboard/services",
        icon: FiLayers,
      },
      {
        name: "Pillars",
        href: "/dashboard/pillars",
        icon: FiShield,
      },
      {
  name: "Footer Settings",
  href: "/dashboard/footer",
  icon: FiEdit3,
},
    ],
  },
  {
    label: "WEBSITE",
    items: [
      {
        name: "View Website",
        href: "/",
        icon: FiGlobe,
        external: true,
      },
    ],
  },
];

export default function Sidebar({
  admin,
  mobileOpen = false,
  onClose,
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      // Import your existing adminApi if needed.
      const { adminApi } = await import("@/lib/api");
      await adminApi.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      router.replace("/login");
    }
  };

  const isActive = (href) => {
    if (href === "/dashboard") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#eae8e3] bg-white transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-[82px] items-center justify-between border-b border-[#eae8e3] px-6">
          <Link
            href="/dashboard"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c6382b] text-lg font-bold text-white">
              P
            </div>

            <div>
              <p className="text-[15px] font-bold tracking-tight text-[#252321]">
                PROPERTY TREAT
              </p>
              <p className="mt-0.5 text-[10px] font-semibold tracking-[.2em] text-[#85817c]">
                CANADA ADMIN
              </p>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#85817c] hover:bg-[#f6f5f2] lg:hidden"
          >
            <FiX size={19} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
          {navigation.map((group) => (
            <div key={group.label}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[.18em] text-[#a09b94]">
                {group.label}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = !item.external && isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      onClick={onClose}
                      className={`group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                        active
                          ? "bg-[#f9eae7] text-[#c6382b]"
                          : "text-[#716d68] hover:bg-[#faf9f7] hover:text-[#c6382b]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={18} />
                        {item.name}
                      </span>

                      {active && (
                        <FiChevronRight size={15} />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Admin profile */}
        <div className="border-t border-[#eae8e3] p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#faf9f7] p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f9eae7] font-bold text-[#c6382b]">
              {(admin?.name || admin?.email || "A")
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#292724]">
                {admin?.name || "Administrator"}
              </p>
              <p className="truncate text-xs text-[#85817c]">
                {admin?.email || "Admin Account"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <FiLogOut size={17} />
            Sign Out
          </button>

          <p className="mt-4 text-center text-[10px] text-[#aaa49c]">
            Property Treat Canada © 2026
          </p>
        </div>
      </aside>
    </>
  );
}
