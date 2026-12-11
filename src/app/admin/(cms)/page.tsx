import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { allCategories, formatPrice } from "@/data/products";
import { requireAdmin } from "@/lib/auth/admin";
import { getCategories, toPageSeo } from "@/lib/cms/content";
import { emptySeo, pageInfo, pageKeys } from "@/lib/cms/types";
import { checkSeo } from "@/lib/cms/seo-check";
import { db } from "@/lib/db";
import { Badge, Icons, PageHeader, ui } from "../components/ui";

export const metadata: Metadata = { title: "Dashboard" };

const when = (d: Date) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(d);

export default async function Dashboard() {
  await requireAdmin();
  const [products, seoRows, activity, baseCategories, newEnquiries] = await Promise.all([
    db.product.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] }),
    db.pageSeo.findMany(),
    db.activity.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    getCategories(),
    db.contactEnquiry.count({ where: { status: "new" } }),
  ]);

  const seoByPage = new Map(seoRows.map((r) => [r.page, toPageSeo(r)]));
  const seo = pageKeys.map((k) => ({
    key: k,
    ...pageInfo[k],
    check: checkSeo(seoByPage.get(k) ?? emptySeo),
  }));
  const seoOk = seo.filter((s) => s.check.status === "good").length;
  const seoScore = Math.round(seo.reduce((n, s) => n + s.check.score, 0) / seo.length);

  const onRequest = products.filter((p) => p.price == null);
  const onePhoto = products.filter((p) => p.images.length < 2);
  const photos = products.reduce((n, p) => n + p.images.length, 0);
  const latest = [...products].sort((a, b) => +b.updatedAt - +a.updatedAt).slice(0, 4);
  const collections = allCategories(products, baseCategories);
  const maxCount = Math.max(
    1,
    ...collections.map((c) => products.filter((p) => p.category === c.id).length),
  );

  const stats = [
    {
      label: "Products",
      value: products.length,
      note: `${collections.length} collections`,
      href: "/admin/products",
    },
    {
      label: "Photos",
      value: photos,
      note: `${onePhoto.length} piece${onePhoto.length === 1 ? "" : "s"} with one photo`,
      href: "/admin/products",
    },
    {
      label: "Price on request",
      value: onRequest.length,
      note: `${products.length - onRequest.length} with a price`,
      href: "/admin/products",
    },
    {
      label: "SEO health",
      value: `${seoScore}%`,
      note: `${seoOk} of ${seo.length} pages fully set`,
      href: "/admin/seo",
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="The catalogue and search settings of the website at a glance."
        actions={
          <>
            <Link href="/admin/contacts" className={`${ui.btn} ${ui.secondary}`}>
              <Icons.mail className="size-4" /> Contacts
              {newEnquiries > 0 && (
                <span className="bg-plum text-ivory rounded-full px-1.5 py-0.5 text-[0.65rem] leading-none">
                  {newEnquiries}
                </span>
              )}
            </Link>
            <Link href="/admin/seo" className={`${ui.btn} ${ui.secondary}`}>
              <Icons.seo className="size-4" /> Edit SEO
            </Link>
            <Link href="/admin/products/new" className={`${ui.btn} ${ui.primary}`}>
              <Icons.plus className="size-4" /> Add product
            </Link>
          </>
        }
      />

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}>
            <Link
              href={s.href}
              className={`${ui.card} group block p-5 transition hover:-translate-y-0.5 hover:shadow-md`}
            >
              <p className="text-ink/55 text-xs font-semibold tracking-[0.14em] uppercase">
                {s.label}
              </p>
              <p className="font-display text-ink mt-2 text-5xl leading-none">{s.value}</p>
              <p className="text-ink/55 mt-2 text-xs">{s.note}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Collections */}
        <section className={`${ui.card} p-6 lg:col-span-7`}>
          <h2 className="font-display text-2xl">Collections</h2>
          <ul className="mt-5 space-y-4">
            {collections.map((c) => {
              const n = products.filter((p) => p.category === c.id).length;
              return (
                <li key={c.id}>
                  <div className="flex items-baseline justify-between text-sm">
                    <Link
                      href={`/admin/products?c=${c.id}`}
                      className="hover:text-gold-deep font-medium"
                    >
                      {c.name}
                    </Link>
                    <span className="text-ink/60">
                      {n} piece{n === 1 ? "" : "s"}
                    </span>
                  </div>
                  <div className="bg-ink/6 mt-2 h-2 overflow-hidden rounded-full">
                    <div
                      className="from-gold to-gold-soft h-full rounded-full bg-linear-to-r"
                      style={{ width: `${(n / maxCount) * 100}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>

          <h3 className="text-ink/55 mt-8 text-xs font-semibold tracking-[0.14em] uppercase">
            Recently updated
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {latest.map((p) => (
              <li key={p.id}>
                <Link href={`/admin/products/${p.id}`} className="group block">
                  <span className="bg-sand relative block aspect-[3/4] overflow-hidden rounded-xl">
                    {p.images[0] && (
                      <Image
                        src={p.images[0]}
                        alt=""
                        fill
                        sizes="160px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </span>
                  <span className="mt-2 block truncate text-sm font-medium">{p.name}</span>
                  <span className="text-ink/55 block text-xs">
                    {p.code} · {formatPrice(p.price ?? undefined)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* SEO health */}
        <section className={`${ui.card} p-6 lg:col-span-5`}>
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl">SEO health</h2>
            <Link href="/admin/seo" className="text-gold-deep text-sm font-medium hover:underline">
              All pages
            </Link>
          </div>
          <ul className="divide-ink/8 mt-4 divide-y">
            {seo.map((s) => {
              const issue =
                s.check.notes.find((n) => n.level === "bad") ??
                s.check.notes.find((n) => n.level === "warn");
              return (
                <li key={s.key}>
                  <Link
                    href={`/admin/seo/${s.key}`}
                    className="hover:text-gold-deep flex items-center gap-4 py-3.5"
                  >
                    <span className="font-display w-12 shrink-0 text-2xl">{s.check.score}%</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{s.label}</span>
                      <span className="text-ink/55 block truncate text-xs">
                        {issue ? issue.text : "All checks pass"}
                      </span>
                    </span>
                    <Badge tone={s.check.status}>
                      {s.check.status === "good"
                        ? "Good"
                        : s.check.status === "warn"
                          ? "Improve"
                          : "Fix"}
                    </Badge>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Needs attention */}
        <section className={`${ui.card} p-6 lg:col-span-7`}>
          <h2 className="font-display text-2xl">Needs attention</h2>
          {onePhoto.length === 0 && onRequest.length === 0 ? (
            <p className="text-ink/60 mt-3 text-sm">
              Nothing to fix — every piece has a price and several photos.
            </p>
          ) : (
            <ul className="mt-4 space-y-2 text-sm">
              {onePhoto.slice(0, 5).map((p) => (
                <li
                  key={`p-${p.id}`}
                  className="bg-ivory/70 flex items-center justify-between gap-3 rounded-xl px-4 py-2.5"
                >
                  <span>
                    <strong className="font-semibold">{p.code}</strong> has only one photo
                  </span>
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="text-gold-deep font-medium hover:underline"
                  >
                    Add photos
                  </Link>
                </li>
              ))}
              {onRequest.length > 0 && (
                <li className="bg-ivory/70 flex items-center justify-between gap-3 rounded-xl px-4 py-2.5">
                  <span>
                    <strong className="font-semibold">{onRequest.length}</strong> piece
                    {onRequest.length === 1 ? " shows" : "s show"} “Price on Request”
                  </span>
                  <Link
                    href="/admin/products"
                    className="text-gold-deep font-medium hover:underline"
                  >
                    Review
                  </Link>
                </li>
              )}
            </ul>
          )}
        </section>

        {/* Activity */}
        <section className={`${ui.card} p-6 lg:col-span-5`}>
          <h2 className="font-display text-2xl">Recent activity</h2>
          {activity.length === 0 ? (
            <p className="text-ink/60 mt-3 text-sm">Changes made in the CMS will appear here.</p>
          ) : (
            <ol className="border-ink/10 relative mt-4 space-y-4 border-l pl-5">
              {activity.map((a) => (
                <li key={a.id} className="relative">
                  <span className="bg-gold absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full border-2 border-white" />
                  <p className="text-sm">{a.text}</p>
                  <p className="text-ink/50 text-xs">{when(a.createdAt)}</p>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
}
