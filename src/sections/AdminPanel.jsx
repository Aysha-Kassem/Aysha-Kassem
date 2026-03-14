"use client";

import { useState } from "react";
import AdminDashboard from "../app/admin/AdminDashboard";

export default function AdminPanel() {
  const [open, setOpen] = useState(false);

  return (
    <section className="mt-16">
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm"
        >
          {open ? "Hide admin panel" : "Open admin panel"}
        </button>
      </div>
      {open ? (
        <div className="mt-8">
          <AdminDashboard />
        </div>
      ) : null}
    </section>
  );
}
