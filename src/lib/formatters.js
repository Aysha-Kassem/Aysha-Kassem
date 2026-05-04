export function formatDisplayDate(
  value,
  options = { month: "long", day: "numeric", year: "numeric" }
) {
  if (!value) return "";

  const date =
    value instanceof Date
      ? value
      : typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? new Date(`${value}T00:00:00Z`)
      : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    ...options,
    timeZone: "UTC",
  }).format(date);
}

export function formatMonthYear(value) {
  return formatDisplayDate(value, {
    month: "short",
    year: "numeric",
  });
}

export function formatDateRange(value) {
  if (!value) return "";

  if (value instanceof Date) {
    return formatMonthYear(value);
  }

  if (typeof value !== "string") {
    return String(value);
  }

  const normalized = value.trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    return formatMonthYear(normalized);
  }

  return normalized.replace(/\s*-\s*/g, " - ");
}
