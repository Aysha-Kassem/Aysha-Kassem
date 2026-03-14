"use client";

import { useEffect, useMemo, useState } from "react";
import supabase from "../../lib/supabase/client";

const normalizeValue = (value, type) => {
  if (type === "number") {
    if (value === "" || value === null || value === undefined) return null;
    const parsed = Number(value);
    return Number.isNaN(parsed) ? null : parsed;
  }
  if (type === "checkbox") {
    return Boolean(value);
  }
  return value;
};

export default function AdminCollection({
  title,
  description,
  table,
  fields,
  defaultValues,
  sortBy = { column: "order", ascending: true },
  displayField = "title",
  subtitleField,
  beforeSave,
}) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(defaultValues);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sortedFields = useMemo(
    () => fields.filter((field) => field.name !== "id"),
    [fields]
  );

  const load = async () => {
    setLoading(true);
    setError("");
    const response = await supabase
      .from(table)
      .select("*")
      .order(sortBy.column, { ascending: sortBy.ascending });

    if (response.error) {
      setError(response.error.message);
      setItems([]);
    } else {
      setItems(response.data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [table]);

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    const nextForm = { ...defaultValues };
    sortedFields.forEach((field) => {
      nextForm[field.name] = item[field.name] ?? defaultValues[field.name] ?? "";
    });
    setForm(nextForm);
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(defaultValues);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this item? This cannot be undone.");
    if (!confirmed) return;

    const response = await supabase.from(table).delete().eq("id", id);
    if (response.error) {
      setError(response.error.message);
    } else {
      load();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    let payload = { ...form };
    sortedFields.forEach((field) => {
      payload[field.name] = normalizeValue(payload[field.name], field.type);
    });

    if (beforeSave) {
      payload = beforeSave(payload, { editingId, items });
    }

    const response = editingId
      ? await supabase.from(table).update(payload).eq("id", editingId)
      : await supabase.from(table).insert(payload);

    if (response.error) {
      setError(response.error.message);
      return;
    }

    setForm(defaultValues);
    setEditingId(null);
    load();
  };

  return (
    <section className="grid gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/50 p-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </h2>
        {description ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        ) : null}
      </div>

      {error ? (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 p-3 rounded-lg">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          {sortedFields.map((field) => (
            <label key={field.name} className="grid gap-2 text-sm">
              <span className="text-zinc-600 dark:text-zinc-300">
                {field.label}
              </span>
              {field.type === "textarea" ? (
                <textarea
                  value={form[field.name] ?? ""}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                  rows={field.rows || 4}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/60 p-2"
                />
              ) : field.type === "select" ? (
                <select
                  value={form[field.name] ?? ""}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                  className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/60 p-2"
                >
                  <option value="">Select...</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || "text"}
                  value={form[field.name] ?? ""}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                  className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/60 p-2"
                />
              )}
            </label>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {editingId ? "Update" : "Add"}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700"
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="grid gap-3">
        {loading ? (
          <p className="text-sm text-zinc-500">Loading...</p>
        ) : null}
        {!loading && items.length === 0 ? (
          <p className="text-sm text-zinc-500">No items yet.</p>
        ) : null}
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 rounded-lg border border-zinc-200 dark:border-zinc-700 p-3"
          >
            <div>
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                {item[displayField]}
              </div>
              {subtitleField && item[subtitleField] ? (
                <div className="text-xs text-zinc-500">
                  {item[subtitleField]}
                </div>
              ) : null}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleEdit(item)}
                className="px-3 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 text-sm"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="px-3 py-1 rounded-md border border-red-200 text-sm text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
