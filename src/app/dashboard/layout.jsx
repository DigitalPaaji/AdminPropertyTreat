
import DashboardAuth from "@/components/admin/DashboardAuth";

export const instant = false;

export default function DashboardLayout({ children }) {
  return <DashboardAuth>{children}</DashboardAuth>;
}
