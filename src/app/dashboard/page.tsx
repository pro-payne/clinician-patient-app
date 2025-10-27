"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuthStore } from "@/store/useAuthStore";
import NavBar from "@/components/NavBar";
import BiometricCard from "@/components/BiometricCard";
import dynamic from "next/dynamic";

const D3Chart = dynamic(() => import("@/components/D3Chart"), { ssr: false });

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  // no redirect here — ProtectedRoute handles it
  return (
    <ProtectedRoute mode="protected">
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-900">
        <NavBar />
        <main className="p-6 max-w-5xl mx-auto">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold">{user?.displayName ?? "User"}</h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">{user?.email}</p>
            </div>
          </div>

          <section className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <BiometricCard title="Heart Rate" value="78 bpm" />
            <BiometricCard title="Steps" value="5,412" />
            <BiometricCard title="Sleep" value="7h 20m" />
          </section>

          <section className="mt-8 bg-white dark:bg-zinc-800 p-4 rounded-lg shadow-sm">
            <h2 className="font-semibold mb-3">Activity (Steps)</h2>
            <D3Chart />
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
