"use client";

import Image from "next/image";
import { useId, useState, type FormEvent } from "react";
import { categories, products, PHOTO } from "@/data/products";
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

const topics = [...categories.map((c) => c.name), "Something else"];

const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
} as const;

const field =
  "border-ink/20 placeholder:text-ink/35 focus:border-gold-deep w-full border-b bg-transparent py-3 text-[1rem] outline-none transition-colors";
const label = "text-ink/60 text-[0.64rem] font-medium tracking-[0.28em] uppercase";

/**
 * Contact methods + an enquiry form. There is no backend: the form composes the
 * message and opens WhatsApp (or the visitor's email app) with it ready to send.
 */
export default function ContactPanel() {
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const match = products.find((p) => p.code.toLowerCase() === code.trim().toLowerCase());

  const compose = () =>
    [
      `Hello ${site.name},`,
      "",
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Interested in: ${topic}`,
      code.trim()
        ? `Product code: ${match ? `${match.code} (${match.name}, ${match.metal})` : code.trim()}`
        : null,
      message.trim() ? ["", message.trim()] : null,
    ]
      .flat()
      .filter((l) => l != null)
      .join("\n");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappLink(compose()), "_blank", "noopener,noreferrer");
  };

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Enquiry — ${topic}${match ? ` (${match.code})` : ""}`,
  )}&body=${encodeURIComponent(compose())}`;

  const methods = [
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: "Send a product code",
      href: whatsappLink(`Hello ${site.name}, I'd like to know more about your collection.`),
      cta: "Chat",
      external: true,
    },
    { icon: PhoneIcon, label: "Call us", value: site.phone, href: tel, cta: "Call" },
    {
      icon: MailIcon,
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      cta: "Write",
    },
    {
      icon: PinIcon,
      label: "Visit the store",
      value: site.address,
      href: site.mapsUrl,
      cta: "Directions",
      external: true,
    },
  ];

  const social = (Object.entries(site.social) as [keyof typeof socialIcons, string][]).filter(
    ([, url]) => url,
  );

  return (
    <section id="enquire" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Ways to reach us */}
        <div className="lg:col-span-5">
          <p data-reveal className="eyebrow">
            Get in touch
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-5xl leading-[0.95] font-light md:text-6xl"
          >
            Four ways <em className="text-gold-deep">to reach us</em>
          </h2>

          <ul className="border-ink/12 mt-10 border-t">
            {methods.map(({ icon: Icon, label: l, value, href, cta, external }) => (
              <li key={l} data-reveal className="border-ink/12 border-b">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-5 py-5"
                >
                  <span className="bg-sand text-gold-deep group-hover:bg-plum group-hover:text-gold-soft grid size-12 shrink-0 place-items-center rounded-full transition-colors duration-500">
                    <Icon className="size-4.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`${label} block`}>{l}</span>
                    <span className="font-display mt-1 block text-xl leading-snug md:text-[1.4rem]">
                      {value}
                    </span>
                  </span>
                  <span className="text-gold-deep hidden items-center gap-1.5 text-[0.66rem] font-medium tracking-[0.2em] uppercase sm:inline-flex">
                    {cta}
                    <ArrowIcon className="ease-lux size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-8 flex items-start gap-4">
            <span className="bg-sand text-gold-deep grid size-12 shrink-0 place-items-center rounded-full">
              <ClockIcon className="size-4.5" />
            </span>
            <div>
              <p className={label}>Opening hours</p>
              <p className="mt-1.5 leading-relaxed">{site.hours}</p>
            </div>
          </div>

          {social.length > 0 && (
            <div data-reveal className="mt-10 flex items-center gap-4">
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
                        className="border-ink/15 hover:border-plum hover:bg-plum hover:text-ivory grid size-10 place-items-center rounded-full border transition-colors duration-300"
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

        {/* Enquiry form */}
        <div className="lg:col-span-7">
          <form
            data-reveal
            onSubmit={onSubmit}
            className="border-ink/10 relative border bg-[#fbf7f0] p-7 shadow-[0_40px_80px_-50px_rgb(44_21_50/0.45)] md:p-12"
          >
            <span
              aria-hidden="true"
              className="via-gold absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent to-transparent"
            />
            <p className="eyebrow">Send an enquiry</p>
            <h3 className="font-display mt-3 text-4xl leading-tight font-light md:text-[2.7rem]">
              Tell us what you&apos;re <em className="text-gold-deep">looking for</em>
            </h3>
            <p className="text-ink/60 mt-3 max-w-lg text-sm leading-relaxed">
              Fill this in and we&apos;ll open WhatsApp with your message ready to send — or send it
              by email instead.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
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
            </div>

            <fieldset className="mt-9">
              <legend className={label}>Interested in</legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <label
                    key={t}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${
                      topic === t
                        ? "border-plum bg-plum text-ivory"
                        : "border-plum/20 hover:border-plum"
                    }`}
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={t}
                      checked={topic === t}
                      onChange={() => setTopic(t)}
                      className="sr-only"
                    />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-9 grid items-end gap-6 sm:grid-cols-[1fr_auto]">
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
              {/* live preview of a recognised code */}
              <div
                aria-live="polite"
                className={`ease-lux flex items-center gap-3 transition-all duration-500 ${
                  match ? "opacity-100" : "pointer-events-none opacity-0 max-sm:hidden"
                }`}
              >
                {match && (
                  <>
                    <span className="bg-sand relative size-14 shrink-0 overflow-hidden rounded-t-full">
                      <Image
                        src={match.image}
                        alt=""
                        width={PHOTO.width}
                        height={PHOTO.height}
                        sizes="3.5rem"
                        className="size-full object-cover"
                      />
                    </span>
                    <span>
                      <span className="font-display block text-lg leading-tight">{match.name}</span>
                      <span className="text-ink/55 block text-xs">{match.metal}</span>
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="mt-9">
              <label htmlFor={`${id}-msg`} className={label}>
                Message
              </label>
              <textarea
                id={`${id}-msg`}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Occasion, size, when you'd like to visit…"
                className={`${field} resize-none`}
              />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="submit"
                className="group bg-plum text-ivory hover:bg-gold inline-flex cursor-pointer items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
              >
                <WhatsAppIcon className="size-4" />
                Send on WhatsApp
                <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </button>
              <a
                href={mailto}
                className="text-ink/70 hover:text-ink border-gold/60 hover:border-ink border-b pb-1 text-sm transition-colors"
              >
                or send by email
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
