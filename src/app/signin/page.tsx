"use client";

import SignInButton from "@/components/SignInButton";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function SignIn() {
  return (
    <ProtectedRoute mode="guest">
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-gray-100 to-slate-200 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 p-6">
        <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl px-8 py-10 flex flex-col items-center">
          <div className="w-full text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Patient-Clinician Portal
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Welcome back! Please sign in to continue
            </p>
          </div>

          <div className="w-full flex flex-col items-center">
            <SignInButton />
          </div>

          <div className="flex items-center justify-center w-full my-6">
            <span className="h-px w-20 bg-gray-300 dark:bg-gray-700"></span>
            <span className="px-3 text-sm text-gray-500 dark:text-gray-400">
              or
            </span>
            <span className="h-px w-20 bg-gray-300 dark:bg-gray-700"></span>
          </div>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            By continuing, you agree to our
            <a
              href="#"
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              Terms of Service
            </a>
            and
            <a
              href="#"
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </main>
    </ProtectedRoute>
  );
}
