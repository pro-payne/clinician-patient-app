"use client";
import { signOutUser } from "@/lib/firebase";
import { useAuthStore } from "@/store/useAuthStore";

export default function SignOutButton() {
  const clearUser = useAuthStore((state) => state.clearUser);

  const handleSignOut = async () => {
    await signOutUser();
    clearUser();
    // Clear any other user-related data
    localStorage.clear();
    console.log("User signed out");
  };

  return (
    <button
      onClick={handleSignOut}
      className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
    >
      Sign out
    </button>
  );
}
