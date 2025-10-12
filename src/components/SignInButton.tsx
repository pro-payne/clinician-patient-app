"use client";

import { signInWithGoogle } from "@/lib/firebase";
import { useAuthStore } from "@/store/useAuthStore";

export default function SignInButton() {
    const setUser = useAuthStore((state) => state.setUser);
      const handleSignIn = async () => {
    try {
      const user = await signInWithGoogle();
      if (user) {
        console.log("User signed in:", user);
        if (user.email) {
          setUser({ ...user, email: user.email });
        } else {
          console.error("User email is null");
        }
      }
    } catch (error) {
      console.error("Error during sign-in:", error);
    }
  };
  return (
    <button
      onClick={handleSignIn}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
    >
      Sign in with Google
    </button>
  );
}
