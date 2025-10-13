"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
    const user = useAuthStore((state) => state.user);
  const router = useRouter();
  useEffect(() => {
    console.log("ProtectedRoute - user:", user);
    if (user === null) {
      router.push("/signin");
    }
  }, [user, router]);
  if (!user) {
    return <p className="text-center mt-10">Loading...</p>;
  }
  return <>{children}</>;
};
