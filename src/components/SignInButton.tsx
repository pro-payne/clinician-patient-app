"use client";

import { signInWithGoogle } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function SignInButton() {
  const router = useRouter();

  const handleSignIn = async () => {
    try {
      const user = await signInWithGoogle();
      const token = await user.getIdToken();
      console.log("Token first 10 chars:", token.slice(0, 10));
      console.log("User signed in:", user);
      // Redirect to the dashboard after successful login
      if (user) {
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Error during sign-in:", error);
      alert("Sign-in popup blocked or failed. Check console for details.");
    }
  };

  return (
    <button
      onClick={handleSignIn}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      Sign in with Google
    </button>
  );
}
