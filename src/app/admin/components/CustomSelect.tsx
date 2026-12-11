"use client";

import { useEffect, useRef, useState } from "react";
import { Icons, ui } from "./ui";

export type SelectOption = {
  id: string;
  label: string;
  count?: number;
};

/**
 * Custom dropdown menu built without native <select>/<option> tags.
 * Supports optional inline creation of new options (e.g. adding custom collections).
 */
export default function CustomSelect({
  id,
  name,
  value,
  options,
  onChange,
  allowCreate = false,
  createPlaceholder = "New collection name",
  onCreate,
  canDeleteOption,
  onDeleteOption,
  ariaLabel,
  invalid,
  describedBy,
  className = "",
}: {
  id?: string;
  name?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  allowCreate?: boolean;
  createPlaceholder?: string;
  onCreate?: (label: string) => string | void | Promise<string | void>;
  canDeleteOption?: (opt: SelectOption) => boolean;
  onDeleteOption?: (id: string) => void | Promise<void>;
  ariaLabel?: string;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const root = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.id === value);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleCreate = async () => {
    const label = draft.trim();
    if (label.length < 2 || !onCreate) return;
    const nextId = await onCreate(label);
    if (nextId) onChange(nextId);
    setDraft("");
    setOpen(false);
  };

  return (
    <div ref={root} className={`relative ${className}`}>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        onClick={() => setOpen((o) => !o)}
        className={`${ui.input} flex cursor-pointer items-center justify-between gap-3 text-left ${open ? "border-gold ring-gold/15 ring-3" : ""} ${invalid ? "border-red-500 ring-red-500/10" : ""}`}
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          <span className="truncate">{selected?.label ?? value}</span>
          {selected?.count != null && (
            <span className="text-ink/45 text-xs tabular-nums">{selected.count}</span>
          )}
        </span>
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className={`text-ink/50 size-3 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {open && (
        <div className="border-ink/12 absolute right-0 left-0 z-40 mt-1.5 overflow-hidden rounded-xl border bg-white shadow-[0_18px_40px_-14px_rgb(22_17_14/0.22)]">
          <ul role="listbox" aria-label={ariaLabel} className="max-h-60 overflow-y-auto p-1.5">
            {options.map((opt) => {
              const active = opt.id === value;
              const deletable = onDeleteOption && (!canDeleteOption || canDeleteOption(opt));
              return (
                <li key={opt.id} className="flex items-center gap-1">
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChange(opt.id);
                      setOpen(false);
                    }}
                    className={`flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      active
                        ? "bg-plum text-ivory font-medium"
                        : "text-ink/80 hover:bg-ivory hover:text-ink"
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    <span className="flex shrink-0 items-center gap-2">
                      {opt.count != null && (
                        <span
                          className={`text-xs tabular-nums ${active ? "text-gold-soft" : "text-ink/45"}`}
                        >
                          {opt.count}
                        </span>
                      )}
                      {active && <Icons.check className="size-3.5" />}
                    </span>
                  </button>
                  {deletable && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteOption(opt.id);
                      }}
                      aria-label={`Delete ${opt.label}`}
                      title={`Delete ${opt.label}`}
                      className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-red-500 transition-colors hover:bg-red-50 hover:text-red-700"
                    >
                      <Icons.trash className="size-3.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          {allowCreate && (
            <div className="border-ink/10 bg-ivory/60 border-t p-2">
              <p className="text-ink/55 mb-1.5 px-1 text-[0.65rem] font-semibold tracking-[0.12em] uppercase">
                Add new collection
              </p>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleCreate();
                    }
                  }}
                  placeholder={createPlaceholder}
                  className="border-ink/15 focus:border-gold min-w-0 flex-1 rounded-lg border bg-white px-2.5 py-1.5 text-sm outline-none"
                />
                <button
                  type="button"
                  disabled={draft.trim().length < 2}
                  onClick={handleCreate}
                  className="bg-plum text-ivory hover:bg-plum-soft cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Add
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
