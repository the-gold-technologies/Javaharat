"use client";

import Image from "next/image";
import { useId, useMemo, useState, type FormEvent } from "react";
import { PHOTO } from "@/data/products";
import { useCatalog } from "@/components/CatalogProvider";
import { site, whatsappLink } from "@/data/site";
import {
  ArrowIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
  YoutubeIcon,
} from "@/components/icons";

const tel = `tel:${site.phone.replace(/\s/g, "")}`;

const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
} as const;

const field =
  "border-ink/20 placeholder:text-ink/35 focus:border-gold-deep w-full border-b bg-transparent py-2 text-[0.95rem] outline-none transition-colors";
const label = "text-ink/60 block text-[0.64rem] font-medium tracking-[0.26em] uppercase";

/**
 * Two open columns on the section background: contact methods (two per row) and an
 * enquiry form. There is no
 * backend: the form composes the message and opens WhatsApp (or email) ready to send.
 */
export default function ContactPanel() {
  const id = useId();
  const { products, collections } = useCatalog();
  const topics = useMemo(
    () => [...collections.map((c) => c.name), "Something else"],
    [collections],
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(() => collections[0]?.name ?? "Something else");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const match = products.find((p) => p.code.toLowerCase() === code.trim().toLowerCase());

  const compose = () =>
    [
      `Hello ${site.name},`,
      "",
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Interested in: ${topic}`,
      code.trim()
        ? `Product code: ${match ? `${match.code} (${match.name}, ${match.metal})` : code.trim()}`
        : null,
      message.trim() ? ["", message.trim()] : null,
    ]
      .flat()
      .filter((l) => l != null)
      .join("\n");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSent(false);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          topic,
          productCode: code,
          message,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error || "Could not send your enquiry. Please try again.");
        return;
      }
      setSent(true);
      setName("");
      setPhone("");
      setEmail("");
      setCode("");
      setMessage("");
    } catch {
      setError("Network error while sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = whatsappLink(compose());

  const methods = [
    {
      icon: PinIcon,
      title: "Location",
      value: site.address,
      href: site.mapsUrl,
      external: true,
    },
    {
      icon: WhatsAppIcon,
      title: "WhatsApp",
      value: "Send a product code",
      href: whatsappLink(`Hello ${site.name}, I'd like to know more about your collection.`),
      external: true,
    },
    {
      icon: MailIcon,
      title: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      icon: PhoneIcon,
      title: "Phone",
      value: `${site.phone} / ${site.secondaryPhone}`,
      href: tel,
    },
  ];

  const social = (Object.entries(site.social) as [keyof typeof socialIcons, string][]).filter(
    ([, url]) => url,
  );

  return (
    <section id="enquire" className="bg-ivory scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-stretch gap-14 px-5 md:px-10 lg:grid-cols-2 lg:gap-0">
        {/* Left column: contact details */}
        <div data-reveal className="flex flex-col lg:pr-14">
          <p className="eyebrow">Get in touch</p>
          <h2 className="font-display mt-3 text-4xl leading-[0.98] font-light md:text-[2.75rem]">
            Reach <em className="text-gold-deep">our boutique</em>
          </h2>
          <p className="text-ink/60 mt-2.5 max-w-lg text-sm leading-relaxed">
            Visit us in person, call ahead, or send a product code on WhatsApp for today&apos;s
            price and availability.
          </p>

          {/* Two per row: Location + WhatsApp, then Email + Phone */}
          <ul className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {methods.map(({ icon: Icon, title, value, href, external }) => (
              <li key={title}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col"
                >
                  <span className="flex items-center gap-3">
                    <span className="bg-sand text-gold-deep group-hover:bg-plum group-hover:text-gold-soft grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-500">
                      <Icon className="size-4" />
                    </span>
                    <span className={label}>{title}</span>
                    <ArrowIcon className="text-gold-deep ease-lux ml-auto size-3.5 shrink-0 opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100" />
                  </span>
                  <span className="font-display decoration-gold/60 mt-3 block text-xl leading-snug break-words underline-offset-4 group-hover:underline">
                    {value}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-x-10 gap-y-5 pt-10">
            <div className="flex items-center gap-3">
              <span className="bg-sand text-gold-deep grid size-10 shrink-0 place-items-center rounded-full">
                <ClockIcon className="size-4" />
              </span>
              <div>
                <p className={label}>Opening hours</p>
                <p className="mt-0.5 text-sm">{site.hours}</p>
              </div>
            </div>

            {social.length > 0 && (
              <div className="flex items-center gap-3">
                <p className={label}>Follow</p>
                <ul className="flex gap-2">
                  {social.map(([k, url]) => {
                    const Icon = socialIcons[k];
                    return (
                      <li key={k}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={k[0].toUpperCase() + k.slice(1)}
                          className="border-ink/15 bg-sand/50 hover:border-plum hover:bg-plum hover:text-ivory grid size-9 place-items-center rounded-full border transition-colors duration-300"
                        >
                          <Icon className="size-4" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right column: enquiry form */}
        <form data-reveal onSubmit={onSubmit} className="flex flex-col lg:pl-8">
          <p className="eyebrow">Send an enquiry</p>
          <h2 className="font-display mt-3 text-4xl leading-[0.98] font-light md:text-[2.75rem]">
            Tell us what you&apos;re <em className="text-gold-deep">looking for</em>
          </h2>
          <p className="text-ink/60 mt-2.5 max-w-lg text-sm leading-relaxed">
            Share your details below — our studio team will receive it by email and get back to you
            shortly.
          </p>

          <div className="mt-7 grid gap-x-7 gap-y-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className={label}>
                Your name *
              </label>
              <input
                id={`${id}-name`}
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className={field}
              />
            </div>
            <div>
              <label htmlFor={`${id}-phone`} className={label}>
                Phone
              </label>
              <input
                id={`${id}-phone`}
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91"
                className={field}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-email`} className={label}>
                Email
              </label>
              <input
                id={`${id}-email`}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={field}
              />
            </div>
            <div>
              <label htmlFor={`${id}-topic`} className={label}>
                Interested in
              </label>
              <div className="relative">
                <select
                  id={`${id}-topic`}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={`${field} cursor-pointer appearance-none pr-7`}
                >
                  {topics.map((t) => (
                    <option key={t} value={t} className="bg-ivory text-ink">
                      {t}
                    </option>
                  ))}
                </select>
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className="text-ink/50 pointer-events-none absolute top-1/2 right-1 size-3 -translate-y-1/2"
                >
                  <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </div>
            </div>
            <div>
              <label htmlFor={`${id}-code`} className={label}>
                Product code{" "}
                <span className="text-ink/40 tracking-normal normal-case">(optional)</span>
              </label>
              <input
                id={`${id}-code`}
                list={`${id}-codes`}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. DSET233"
                autoCapitalize="characters"
                className={`${field} uppercase placeholder:normal-case`}
              />
              <datalist id={`${id}-codes`}>
                {products.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.name} · {p.metal}
                  </option>
                ))}
              </datalist>
            </div>
          </div>

          {match && (
            <div
              aria-live="polite"
              className="bg-sand/60 mt-4 inline-flex items-center gap-3 self-start rounded-full py-1.5 pr-5 pl-1.5"
            >
              <span className="bg-ivory relative size-9 shrink-0 overflow-hidden rounded-full">
                <Image
                  src={match.image}
                  alt=""
                  width={PHOTO.width}
                  height={PHOTO.height}
                  sizes="2.5rem"
                  className="size-full object-cover"
                />
              </span>
              <span>
                <span className="font-display text-base leading-tight">{match.name}</span>
                <span className="text-ink/55 ml-2 text-xs">{match.metal}</span>
              </span>
            </div>
          )}

          <div className="mt-5">
            <label htmlFor={`${id}-msg`} className={label}>
              Message
            </label>
            <textarea
              id={`${id}-msg`}
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Occasion, size, or when you'd like to visit…"
              className={`${field} resize-none`}
            />
          </div>

          {error && (
            <p role="alert" className="mt-4 text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          {sent && (
            <div
              role="status"
              className="border-gold/40 bg-sand/60 text-ink mt-4 rounded-xl border px-4 py-3 text-sm"
            >
              Thank you — your enquiry has been sent to our studio. We&apos;ll be in touch soon.
            </div>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
            <button
              type="submit"
              disabled={submitting}
              className="group bg-plum text-ivory hover:bg-gold inline-flex cursor-pointer items-center gap-3 px-7 py-3.5 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <MailIcon className="size-4" />
              {submitting ? "Sending…" : "Send enquiry"}
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/70 hover:text-ink border-gold/60 hover:border-ink inline-flex items-center gap-1.5 border-b pb-0.5 text-sm transition-colors"
            >
              <WhatsAppIcon className="size-3.5" />
              or send on WhatsApp
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
