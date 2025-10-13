import React from "react";

export default function BiometricCard({ title, value, small }: { title: string; value: string; small?: boolean }) {
  return (
    <div className="rounded-lg border p-4 shadow-sm bg-white dark:bg-zinc-800">
      <div className="text-sm text-gray-500 dark:text-gray-300">{title}</div>
      <div className={`mt-2 font-semibold ${small ? "text-lg" : "text-2xl"}`}>{value}</div>
    </div>
  );
}
