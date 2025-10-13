"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RoleToggle from "./RoleToggle";
import { useRoleStore } from "@/store/useRoleStore";
import { useAuthStore } from "@/store/useAuthStore";
import SignOutButton from "./SignoutButton";

export default function NavBar() {
  
  const pathname = usePathname(); // current path
  const role = useRoleStore((s) => s.role);
  const user = useAuthStore((s) => s.user);

  const items =
    role === "Clinician"
      ? ["Dashboard", "Patient Lookup", "AI Assistant"]
      : ["Dashboard", "AI Assistant"];

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b bg-white dark:bg-zinc-900">
      <div className="flex items-center gap-4">
        <div className="font-bold">PC App</div>
        <nav className="flex gap-3">
          {items.map((it) => {
            const href = `/${it.toLowerCase().replace(/\s+/g, "-")}`;
            const isActive = pathname === href;
            return (
              <Link
                key={it}
                href={href}
                className={`text-sm px-2 py-1 rounded ${
                  isActive
                    ? "underline underline-offset-4 font-semibold text-blue-600 dark:text-blue-400"
                    : "hover:underline"
                }`}
              >
                {it}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <RoleToggle />
        {user ? (
          <>
            <div className="hidden sm:block text-sm">{user.displayName}</div>
            <SignOutButton />
          </>
        ) : (
          <div className="text-sm">Not signed in</div>
        )}
      </div>
    </header>
  );
}
