"use client";

import { useMemo, useState, useTransition } from "react";
import { whatsappLink } from "@/data/site";
import { useToast } from "../../components/Toast";
import { Badge, Icons, ui } from "../../components/ui";
import { deleteEnquiry, updateEnquiryStatus, type EnquiryStatus } from "./actions";

export type EnquiryItem = {
  id: string;
  name: string;
  phone: string;
  email: string;
  topic: string;
  productCode: string;
  message: string;
  status: EnquiryStatus;
  emailed: boolean;
  createdAt: string;
};

const PER_PAGE = 12;

const statusTone: Record<EnquiryStatus, "warn" | "neutral" | "good"> = {
  new: "warn",
  read: "neutral",
  replied: "good",
};

const statusLabel: Record<EnquiryStatus, string> = {
  new: "New",
  read: "Read",
  replied: "Replied",
};

const formatDateParts = (iso: string) => {
  const d = new Date(iso);
  return {
    date: new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeZone: "Asia/Kolkata",
    }).format(d),
    time: new Intl.DateTimeFormat("en-IN", {
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(d),
  };
};

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));

export default function ContactsTable({ initial }: { initial: EnquiryItem[] }) {
  const toast = useToast();
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<EnquiryItem | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<EnquiryItem | null>(null);
  const [pending, startTransition] = useTransition();

  const counts = useMemo(() => {
    const c = { all: items.length, new: 0, read: 0, replied: 0 };
    for (const item of items) c[item.status] += 1;
    return c;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "all" && item.status !== filter) return false;
      if (!q) return true;
      return [item.name, item.phone, item.email, item.topic, item.productCode, item.message]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [items, filter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const changeStatus = (item: EnquiryItem, next: EnquiryStatus) => {
    if (item.status === next) return;
    setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, status: next } : x)));
    if (selected?.id === item.id) setSelected({ ...item, status: next });
    startTransition(async () => {
      try {
        const res = await updateEnquiryStatus(item.id, next);
        if (!res.ok) throw new Error(res.error);
        toast.success(`Marked as ${statusLabel[next]}`);
      } catch {
        setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, status: item.status } : x)));
        toast.error("Could not update status");
      }
    });
  };

  const openDetail = (item: EnquiryItem) => {
    setSelected(item);
    if (item.status === "new") changeStatus(item, "read");
  };

  const confirmRemove = () => {
    if (!confirmDelete) return;
    const target = confirmDelete;
    setConfirmDelete(null);
    if (selected?.id === target.id) setSelected(null);
    setItems((prev) => prev.filter((x) => x.id !== target.id));
    startTransition(async () => {
      try {
        await deleteEnquiry(target.id);
        toast.success(`Deleted enquiry from ${target.name}`);
      } catch {
        setItems((prev) => [target, ...prev]);
        toast.error("Could not delete enquiry");
      }
    });
  };

  return (
    <div className="space-y-4">
      {/* Filter pills & search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", "new", "read", "replied"] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setFilter(tab);
                  setPage(1);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide capitalize transition-colors ${
                  active
                    ? "bg-plum text-ivory"
                    : "text-ink/70 ring-ink/10 hover:text-ink bg-white ring-1"
                }`}
              >
                {tab} <span className="ml-1 opacity-65">{counts[tab]}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Icons.search className="text-ink/40 pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, phone, code…"
            className={`${ui.input} mt-0 pl-9`}
          />
        </div>
      </div>

      {/* Table / empty state */}
      {visible.length === 0 ? (
        <div className={`${ui.card} px-6 py-12 text-center`}>
          <p className="font-display text-ink text-2xl">No enquiries found</p>
          <p className="text-ink/55 mt-1 text-sm">
            {items.length === 0
              ? "When visitors submit the contact form on the website, their enquiries will appear here."
              : "Try clearing your search or switching the status filter."}
          </p>
        </div>
      ) : (
        <div className={`${ui.card} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-ink/8 bg-ivory/60 text-ink/55 border-b text-[0.68rem] font-semibold tracking-[0.14em] uppercase">
                <tr>
                  <th className="px-4 py-3">Visitor</th>
                  <th className="px-4 py-3">Interest</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Received</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-ink/8 divide-y">
                {visible.map((item) => {
                  const received = formatDateParts(item.createdAt);
                  return (
                    <tr
                      key={item.id}
                      className={`hover:bg-ivory/40 transition-colors ${
                        item.status === "new" ? "bg-amber-50/30" : ""
                      }`}
                    >
                      <td className="px-4 py-4 align-top">
                        <button
                          type="button"
                          onClick={() => openDetail(item)}
                          className="text-ink cursor-pointer text-left font-medium hover:underline"
                        >
                          {item.name}
                        </button>
                        <div className="text-ink/55 mt-1 space-y-0.5 text-xs">
                          {item.phone && <p>{item.phone}</p>}
                          {item.email && <p className="max-w-[14rem] truncate">{item.email}</p>}
                        </div>
                      </td>
                      <td className="px-4 py-4 align-top whitespace-nowrap">
                        <p className="text-ink text-xs font-medium">{item.topic || "General"}</p>
                        {item.productCode && (
                          <span className="bg-sand text-ink mt-1.5 inline-block rounded px-1.5 py-0.5 font-mono text-[0.7rem]">
                            {item.productCode}
                          </span>
                        )}
                      </td>
                      <td className="max-w-[18rem] min-w-[13rem] px-4 py-4 align-top">
                        <button
                          type="button"
                          onClick={() => openDetail(item)}
                          className="text-ink/75 hover:text-ink line-clamp-3 cursor-pointer text-left text-xs leading-relaxed break-words"
                        >
                          {item.message || "—"}
                        </button>
                      </td>
                      <td className="px-4 py-4 align-top whitespace-nowrap">
                        <div className="flex flex-col items-start gap-1">
                          <Badge tone={statusTone[item.status]}>{statusLabel[item.status]}</Badge>
                          <span className="text-ink/45 text-[0.68rem]">
                            {item.emailed ? "Emailed" : "CMS only"}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 align-top whitespace-nowrap">
                        <p className="text-ink/75 text-xs font-medium">{received.date}</p>
                        <p className="text-ink/45 mt-0.5 text-[0.7rem]">{received.time}</p>
                      </td>
                      <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                        <div className="inline-flex items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => openDetail(item)}
                            title="View details"
                            aria-label="View details"
                            className={ui.iconBtn}
                          >
                            <Icons.eye className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(item)}
                            title="Delete enquiry"
                            aria-label="Delete enquiry"
                            className={`${ui.iconBtn} hover:bg-red-50 hover:text-red-600`}
                          >
                            <Icons.trash className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="text-ink/60 flex items-center justify-between pt-2 text-xs">
          <span>
            Page {safePage} of {totalPages} · {filtered.length} enquiries
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className={`${ui.btn} ${ui.secondary} px-3.5 py-1.5 text-xs`}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className={`${ui.btn} ${ui.secondary} px-3.5 py-1.5 text-xs`}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Detail modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4 backdrop-blur-[2px]"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="font-display text-2xl">{selected.name}</h2>
                  <Badge tone={statusTone[selected.status]}>{statusLabel[selected.status]}</Badge>
                </div>
                <p className="text-ink/50 mt-0.5 text-xs">{formatDate(selected.createdAt)}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className={ui.iconBtn}
              >
                <Icons.close className="size-4" />
              </button>
            </div>

            <dl className="bg-ivory/60 mt-5 grid grid-cols-2 gap-4 rounded-xl p-4 text-sm">
              <div>
                <dt className={ui.label}>Phone</dt>
                <dd className="mt-1">
                  {selected.phone ? (
                    <a href={`tel:${selected.phone}`} className="text-gold-deep hover:underline">
                      {selected.phone}
                    </a>
                  ) : (
                    "—"
                  )}
                </dd>
              </div>
              <div>
                <dt className={ui.label}>Email</dt>
                <dd className="mt-1 truncate">
                  {selected.email ? (
                    <a href={`mailto:${selected.email}`} className="text-gold-deep hover:underline">
                      {selected.email}
                    </a>
                  ) : (
                    "—"
                  )}
                </dd>
              </div>
              <div>
                <dt className={ui.label}>Interested in</dt>
                <dd className="mt-1">{selected.topic || "—"}</dd>
              </div>
              <div>
                <dt className={ui.label}>Product code</dt>
                <dd className="mt-1 font-mono text-xs">{selected.productCode || "—"}</dd>
              </div>
              <div>
                <dt className={ui.label}>Email delivery</dt>
                <dd className="mt-1">
                  <Badge tone={selected.emailed ? "good" : "neutral"}>
                    {selected.emailed ? "Sent to email" : "Saved to CMS only"}
                  </Badge>
                </dd>
              </div>
              <div>
                <dt className={ui.label}>Enquiry ID</dt>
                <dd className="text-ink/60 mt-1 truncate font-mono text-xs">{selected.id}</dd>
              </div>
            </dl>

            <div className="mt-4">
              <p className={ui.label}>Message</p>
              <p className="text-ink/85 border-ink/10 mt-1.5 rounded-xl border p-3.5 text-sm leading-relaxed whitespace-pre-wrap">
                {selected.message || "(No message provided)"}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(["new", "read", "replied"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={pending || selected.status === s}
                    onClick={() => changeStatus(selected, s)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      selected.status === s
                        ? "bg-plum text-ivory"
                        : "border-ink/15 text-ink/70 hover:text-ink border"
                    }`}
                  >
                    {statusLabel[s]}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                {selected.email && (
                  <a
                    href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: Your enquiry at Jvaharat`)}`}
                    className={`${ui.btn} ${ui.secondary} px-3.5 py-1.5 text-xs`}
                  >
                    Reply email
                  </a>
                )}
                {selected.phone && (
                  <a
                    href={whatsappLink(
                      `Hello ${selected.name}, thank you for contacting Jvaharat.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${ui.btn} ${ui.primary} px-3.5 py-1.5 text-xs`}
                  >
                    WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Smooth delete confirmation modal */}
      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4 backdrop-blur-[2px]"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-display text-2xl">Delete enquiry from “{confirmDelete.name}”?</h2>
            <p className="text-ink/60 mt-2 text-sm">
              This will permanently remove this contact enquiry from the CMS.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className={`${ui.btn} ${ui.secondary}`}
              >
                Cancel
              </button>
              <button type="button" onClick={confirmRemove} className={`${ui.btn} ${ui.danger}`}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
