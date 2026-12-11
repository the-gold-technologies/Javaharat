"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/data/site";
import { logout } from "../actions";
import { Icons } from "../components/ui";

const tabs = [
  { href: "/admin", label: "Dashboard", icon: Icons.dashboard },
  { href: "/admin/products", label: "Products", icon: Icons.products },
  { href: "/admin/contacts", label: "Contacts", icon: Icons.mail },
];

export default function AdminNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const seoSectionActive = pathname.startsWith("/admin/seo");
  const [seoOpen, setSeoOpen] = useState(seoSectionActive);
  const active = (href: string) =>
    href === "/admin" ? pathname === href : pathname.startsWith(href);

  return (
    <aside className="bg-plum text-ivory lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:flex-col">
      <div className="flex items-center justify-between px-5 py-4 lg:px-6 lg:py-7">
        <Link href="/admin" className="leading-none" onClick={() => setOpen(false)}>
          <span className="font-display text-2xl tracking-wide">{site.name}</span>
          <span className="text-gold-soft ml-2 text-[0.65rem] font-semibold tracking-[0.3em] uppercase">
            CMS
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="cms-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-10 place-items-center rounded-full hover:bg-white/10 lg:hidden"
        >
          {open ? <Icons.close className="size-5" /> : <Icons.menu className="size-5" />}
        </button>
      </div>

      <nav
        id="cms-nav"
        aria-label="CMS"
        className={`${open ? "block" : "hidden"} border-t border-white/10 px-3 pb-4 lg:flex lg:flex-1 lg:flex-col lg:border-0 lg:px-4`}
      >
        <ul className="space-y-1">
          {tabs.map(({ href, label, icon: Icon }) => {
            const on = active(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={on ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    on
                      ? "bg-white/12 text-white shadow-[inset_3px_0_0_var(--color-gold-soft)]"
                      : "text-ivory/65 hover:bg-white/6 hover:text-white"
                  }`}
                >
                  <Icon className={`size-5 ${on ? "text-gold-soft" : ""}`} />
                  {label}
                </Link>
              </li>
            );
          })}

          <li>
            <button
              type="button"
              onClick={() => setSeoOpen((o) => !o)}
              aria-expanded={seoOpen}
              className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                seoSectionActive
                  ? "bg-white/12 text-white shadow-[inset_3px_0_0_var(--color-gold-soft)]"
                  : "text-ivory/65 hover:bg-white/6 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icons.seo className={`size-5 ${seoSectionActive ? "text-gold-soft" : ""}`} />
                SEO
              </span>
              <Icons.down
                className={`size-4 transition-transform duration-200 ${seoOpen ? "rotate-180" : ""}`}
              />
            </button>

            {seoOpen && (
              <ul className="mt-1 space-y-1 pl-9">
                <li>
                  <Link
                    href="/admin/seo"
                    aria-current={pathname === "/admin/seo" ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      pathname === "/admin/seo" ||
                      (pathname.startsWith("/admin/seo/") &&
                        !pathname.startsWith("/admin/seo/robots"))
                        ? "text-gold-soft bg-white/10"
                        : "text-ivory/65 hover:bg-white/6 hover:text-white"
                    }`}
                  >
                    Pages
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/seo/robots"
                    aria-current={pathname.startsWith("/admin/seo/robots") ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      pathname.startsWith("/admin/seo/robots")
                        ? "text-gold-soft bg-white/10"
                        : "text-ivory/65 hover:bg-white/6 hover:text-white"
                    }`}
                  >
                    Sitemap &amp; Robots.txt
                  </Link>
                </li>
              </ul>
            )}
          </li>

          <li>
            <Link
              href="/admin/settings"
              aria-current={active("/admin/settings") ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                active("/admin/settings")
                  ? "bg-white/12 text-white shadow-[inset_3px_0_0_var(--color-gold-soft)]"
                  : "text-ivory/65 hover:bg-white/6 hover:text-white"
              }`}
            >
              <Icons.settings
                className={`size-5 ${active("/admin/settings") ? "text-gold-soft" : ""}`}
              />
              Settings
            </Link>
          </li>
        </ul>

        <div className="mt-6 space-y-1 border-t border-white/10 pt-4 lg:mt-auto">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory/65 flex items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-white/6 hover:text-white"
          >
            <Icons.external className="size-5" />
            View website
          </a>
          <form action={logout}>
            <button
              type="submit"
              className="text-ivory/65 flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-red-500/15 hover:text-red-200"
            >
              <Icons.logout className="size-5" />
              Sign out
            </button>
          </form>
        </div>
      </nav>
    </aside>
  );
}
