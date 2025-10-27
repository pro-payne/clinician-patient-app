"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";

interface ProtectedRouteProps {
  children: React.ReactNode;
  mode?: "protected" | "guest"; // 'protected' = requires login, 'guest' = unauthenticated only
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  mode = "protected",
}) => {
  const { user, loading } = useAuth();
  const router = useRouter();

  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    if (mode === "protected" && !user) {
      router.replace("/signin");
      return;
    }

    if (mode === "guest" && user) {
      console.log("Redirecting logged-in user from guest page to dashboard");
      router.replace("/dashboard");
    }
  }, [user, loading, router, pathname, mode]);

  const isAuthorized =
    (mode === "protected" && !!user) || (mode === "guest" && !user);

  if ( loading || !isAuthorized) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-zinc-900">
        <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
};
