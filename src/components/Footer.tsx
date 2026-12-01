import Link from "next/link";
import { categories, productsHref } from "@/data/products";
import { site, footerNav, whatsappLink, enquiryText } from "@/data/site";
import Wordmark from "./Wordmark";
import {
  ArrowIcon,
  ArrowUpIcon,
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YoutubeIcon,
} from "./icons";

const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
} as const;

const heading = "text-[0.65rem] tracking-[0.32em] text-gold-soft/70 uppercase";
const link = "text-ivory/70 transition-colors hover:text-ivory";

export default function Footer() {
  const social = (Object.entries(site.social) as [keyof typeof socialIcons, string][]).filter(
    ([, url]) => url,
  );

  return (
    <footer className="bg-plum text-ivory relative overflow-hidden">
      {/* top gold hairline */}
      <div
        aria-hidden="true"
        className="via-gold-soft/60 h-px bg-linear-to-r from-transparent to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-14 md:px-10 md:pt-20">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Closing CTA */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-4xl leading-[1.02] font-light md:text-[3.4rem]">
              Have a piece in mind?
              <br />
              <em className="text-gold-soft">Send us the code.</em>
            </h2>
            <a
              href={whatsappLink(enquiryText())}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gold-soft text-ink hover:bg-ivory mt-9 inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm tracking-wide transition-colors"
            >
              <WhatsAppIcon className="size-4" />
              Chat on WhatsApp
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:col-span-6">
            <nav aria-label="Footer">
              <p className={heading}>Explore</p>
              <ul className="mt-5 space-y-3 text-sm">
                {footerNav.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Collections">
              <p className={heading}>Collections</p>
              <ul className="mt-5 space-y-3 text-sm">
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link href={productsHref(c.id)} data-filter={c.id} className={link}>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className={heading}>Visit</p>
              <address className="text-ivory/70 mt-5 space-y-3 text-sm leading-relaxed not-italic">
                <p>{site.address}</p>
                <p>{site.hours}</p>
                <p>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>
                    {site.phone}
                  </a>
                </p>
              </address>
            </div>

            <nav aria-label="Social media">
              <p className={heading}>Follow</p>
              <ul className="mt-5 flex gap-3">
                {social.map(([k, url]) => {
                  const Icon = socialIcons[k];
                  return (
                    <li key={k}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={k[0].toUpperCase() + k.slice(1)}
                        className="border-ivory/15 text-ivory/80 hover:border-gold-soft hover:bg-gold-soft hover:text-ink grid size-11 place-items-center rounded-full border transition-colors duration-300"
                      >
                        <Icon className="size-4.5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-ivory/15 text-ivory/60 mt-28 flex flex-col-reverse items-start justify-between gap-6 border-t py-7 text-xs sm:flex-row sm:items-center md:mt-48">
          <p>
            © <Year /> {site.name} · {site.tagline} · All prices on request
          </p>
          <a
            href="#top"
            className="group hover:text-ivory inline-flex items-center gap-2 tracking-[0.2em] uppercase transition-colors"
          >
            Back to top
            <span className="border-ivory/20 group-hover:border-gold-soft group-hover:text-gold-soft grid size-8 place-items-center rounded-full border transition-colors">
              <ArrowUpIcon className="size-3.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Full-width brand name as a light watermark behind the footer content */}
      {/* aligned to the content column so the J starts on the same line as the text above */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Wordmark text={site.name} className="opacity-[0.14]" />
        </div>
      </div>
    </footer>
  );
}

/** Prerendered and cached; Next re-renders it when the cache expires. */
async function Year() {
  "use cache";
  return new Date().getFullYear();
}
