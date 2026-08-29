"use client";

import type { Filter } from "@/lib/todos";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "done", label: "Done" },
];

export default function FilterBar({
  filter,
  onChange,
}: {
  filter: Filter;
  onChange: (filter: Filter) => void;
}) {
  return (
    <div className="flex gap-1" role="group" aria-label="Filter todos">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => onChange(value)}
          aria-pressed={filter === value}
          className={
            filter === value
              ? "rounded-lg bg-slate-900 px-3 py-1 text-sm text-white"
              : "rounded-lg px-3 py-1 text-sm text-slate-600 hover:bg-slate-200"
          }
        >
          {label}
        </button>
      ))}
    </div>
  );
}
