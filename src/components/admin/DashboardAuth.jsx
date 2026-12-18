
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminShell from "@/components/AdminShell";
import { adminApi } from "@/lib/api";

export default function DashboardAuth({ children }) {
  const router = useRouter();

  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      try {
        const result = await adminApi.me();

        if (!result?.admin) {
          router.replace("/login");
          return;
        }

        if (active) {
          setAdmin(result.admin);
        }
      } catch (error) {
        console.error("Admin session verification failed:", error);

        if (active) {
          router.replace("/login");
        }
      } finally {
        if (active) {
          setChecking(false);
        }
      }
    };

    checkSession();

    return () => {
      active = false;
    };
  }, [router]);

  if (checking || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f5f2]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-[#e8c5bf] border-t-[#c6382b]" />
          <p className="text-sm text-[#85817c]">
            Checking admin session...
          </p>
        </div>
      </div>
    );
  }

  return <AdminShell admin={admin}>{children}</AdminShell>;
}



// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import AdminShell from "@/components/AdminShell";
// import { adminApi } from "@/lib/api";

// export default function DashboardAuth({ children }) {
//   const router = useRouter();

//   const [admin, setAdmin] = useState(null);
//   const [checking, setChecking] = useState(true);

//   useEffect(() => {
//     let active = true;

//     const checkSession = async () => {
//       try {
//         const result = await adminApi.me();

//         if (!result.admin) {
//           throw new Error("Admin session not found.");
//         }

//         if (active) {
//           setAdmin(result.admin);
//         }
//       } catch (error) {
//         if (active) {
//           router.replace("/login");
//         }
//       } finally {
//         if (active) {
//           setChecking(false);
//         }
//       }
//     };

//     checkSession();

//     return () => {
//       active = false;
//     };
//   }, [router]);

//   if (checking || !admin) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#f6f5f2]">
//         <div className="text-center">
//           <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-[#e8c5bf] border-t-[#c6382b]" />

//           <p className="text-sm text-[#85817c]">
//             Checking admin session...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <AdminShell admin={admin}>
//       {children}
//     </AdminShell>
//   );
// }
