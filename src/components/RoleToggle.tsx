"use client";
import { useRoleStore, Role } from "@/store/useRoleStore";
import React from "react";

export default function RoleToggle() {
  const role = useRoleStore((s) => s.role);
  const setRole = useRoleStore((s) => s.setRole);

  return (
    <select
      value={role}
      onChange={(e) => setRole(e.target.value as Role)}
      className="rounded border px-2 py-1 text-sm"
      aria-label="Select role"
    >
      <option value="Patient">Patient</option>
      <option value="Clinician">Clinician</option>
    </select>
  );
}
