"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Icons } from "./ui";

type Tone = "error" | "success" | "info";
type ToastItem = { id: number; tone: Tone; message: string };

type ToastApi = {
  error: (message: string) => void;
  success: (message: string) => void;
  info: (message: string) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

let nextToastId = 1;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (tone: Tone, message: string) => {
      const id = nextToastId++;
      setItems((prev) => [...prev.slice(-3), { id, tone, message }]);
      window.setTimeout(() => dismiss(id), 4500);
    },
    [dismiss],
  );

  const api = useMemo<ToastApi>(
    () => ({
      error: (m) => push("error", m),
      success: (m) => push("success", m),
      info: (m) => push("info", m),
    }),
    [push],
  );

  return (
    <ToastContext value={api}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2.5 sm:right-6 sm:bottom-6"
      >
        {items.map((t) => {
          const styles =
            t.tone === "error"
              ? "border-red-200 bg-red-50 text-red-900"
              : t.tone === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-ink/12 bg-white text-ink";
          return (
            <div
              key={t.id}
              role={t.tone === "error" ? "alert" : "status"}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-[0_18px_40px_-15px_rgb(22_17_14/0.25)] ${styles}`}
            >
              {t.tone === "error" ? (
                <Icons.alert className="mt-0.5 size-4 shrink-0 text-red-600" />
              ) : (
                <Icons.check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
              )}
              <p className="min-w-0 flex-1 leading-snug">{t.message}</p>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="-mr-1 cursor-pointer p-0.5 text-current/50 transition-colors hover:text-current"
              >
                <Icons.close className="size-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
