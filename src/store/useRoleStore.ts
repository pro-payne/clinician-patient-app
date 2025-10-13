import { create } from "zustand";
export type Role = "Patient" | "Clinician";

interface RoleState {
  role: Role;
  setRole: (r: Role) => void;
}

export const useRoleStore = create<RoleState>((set) => {
  // initial from localStorage
  const initial = (typeof window !== "undefined" ? (localStorage.getItem("pc:role") as Role | null) : null) || "Patient";
  return {
    role: initial,
    setRole: (r: Role) => {
      if (typeof window !== "undefined") localStorage.setItem("pc:role", r);
      set({ role: r });
    },
  };
});
