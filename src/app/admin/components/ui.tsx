import type { ReactNode, SVGProps } from "react";

/** Shared CMS styles: the site's palette (plum, ivory, gold) on white cards. */
export const ui = {
  card: "rounded-2xl border border-ink/8 bg-white shadow-[0_1px_2px_rgb(22_17_14/0.04)]",
  label: "block text-[0.7rem] font-semibold tracking-[0.14em] text-ink/60 uppercase",
  input:
    "mt-2 w-full rounded-xl border border-ink/15 bg-white px-3.5 py-2.5 text-[0.95rem] text-ink outline-none transition placeholder:text-ink/35 focus:border-gold focus:ring-3 focus:ring-gold/15 aria-invalid:border-red-500 aria-invalid:ring-red-500/10",
  hint: "mt-1.5 text-xs text-ink/50",
  error: "mt-1.5 text-xs font-medium text-red-600",
  btn: "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
  /** Round 36px button holding only an icon (give it an aria-label). */
  iconBtn:
    "inline-grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink disabled:cursor-not-allowed disabled:opacity-30",
  primary: "bg-plum text-ivory hover:bg-plum-soft",
  secondary: "border border-ink/15 bg-white text-ink hover:border-ink/40",
  danger: "bg-red-600 text-white hover:bg-red-700",
  ghost: "text-ink/60 hover:bg-ink/5 hover:text-ink",
};

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="font-display text-ink mt-1 text-4xl leading-tight font-medium md:text-[2.6rem]">
          {title}
        </h1>
        {description && <p className="text-ink/60 mt-1.5 max-w-2xl text-sm">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </header>
  );
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  counter,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: ReactNode;
  error?: string;
  counter?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className={ui.label}>
          {label}
        </label>
        {counter}
      </div>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className={ui.error}>
          {error}
        </p>
      ) : (
        hint && <p className={ui.hint}>{hint}</p>
      )}
    </div>
  );
}

const tones = {
  good: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  warn: "bg-amber-50 text-amber-800 ring-amber-600/20",
  bad: "bg-red-50 text-red-700 ring-red-600/15",
  neutral: "bg-ink/5 text-ink/70 ring-ink/10",
};

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export const kb = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.round(bytes / 1024)} KB`;

/* Icons (24×24, stroke) */
const icon = (d: ReactNode) =>
  function Icon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {d}
      </svg>
    );
  };

export const Icons = {
  dashboard: icon(
    <>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </>,
  ),
  products: icon(
    <>
      <path d="M6 3h12l3 6-9 12L3 9z" />
      <path d="M3 9h18M9 3l3 6 3-6M12 21 9 9m3 12 3-12" />
    </>,
  ),
  seo: icon(
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5M8 11h6M11 8v6" />
    </>,
  ),
  external: icon(
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  ),
  logout: icon(<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3" />),
  plus: icon(<path d="M12 5v14M5 12h14" />),
  edit: icon(<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />),
  trash: icon(<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />),
  up: icon(<path d="m6 15 6-6 6 6" />),
  down: icon(<path d="m6 9 6 6 6-6" />),
  left: icon(<path d="m15 6-6 6 6 6" />),
  right: icon(<path d="m9 6 6 6-6 6" />),
  upload: icon(<path d="M12 16V4m-5 5 5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />),
  star: icon(<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />),
  close: icon(<path d="M6 6l12 12M18 6 6 18" />),
  check: icon(<path d="m5 12 5 5L20 7" />),
  alert: icon(
    <path d="M12 9v4m0 4h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />,
  ),
  search: icon(
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>,
  ),
  menu: icon(<path d="M4 7h16M4 12h16M4 17h16" />),
  mail: icon(
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>,
  ),
  eye: icon(
    <>
      <path d="M2.06 12.35a1 1 0 0 1 0-.7C3.42 8.2 7.36 5 12 5s8.58 3.2 9.94 6.65a1 1 0 0 1 0 .7C20.58 15.8 16.64 19 12 19s-8.58-3.2-9.94-6.65Z" />
      <circle cx="12" cy="12" r="3" />
    </>,
  ),
  eyeOff: icon(
    <>
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c4.64 0 8.58 3.2 9.94 6.65a1 1 0 0 1 0 .7 11.4 11.4 0 0 1-2.54 3.74" />
      <path d="M6.61 6.61A11.35 11.35 0 0 0 2.06 11.65a1 1 0 0 0 0 .7C3.42 15.8 7.36 19 12 19a10.4 10.4 0 0 0 5.39-1.61" />
      <path d="m2 2 20 20" />
    </>,
  ),
  globe: icon(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
    </>,
  ),
  fileText: icon(
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>,
  ),
  code: icon(
    <>
      <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />
    </>,
  ),
  braces: icon(
    <>
      <path d="M8 4a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2M16 4a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2" />
    </>,
  ),
  settings: icon(
    <>
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.4 1.09H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </>,
  ),
  user: icon(
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>,
  ),
  lock: icon(
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>,
  ),
};
