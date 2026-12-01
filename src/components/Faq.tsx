"use client";

import { useState } from "react";
import { site, whatsappLink, enquiryText } from "@/data/site";
import { WhatsAppIcon } from "./icons";

/**
 * Answers describe only how this site works plus general facts about gold.
 * TODO(client): add policy questions (exchange, buyback, delivery, payment)
 * once the "Services & Policies" fields on the data sheet are filled in.
 */
const faqs = [
  {
    q: "Why are prices on request?",
    a: "Gold prices move every day, and each piece's price depends on its weight and stones. Send us the product code on WhatsApp and we'll reply with the current price, gross weight and availability.",
  },
  {
    q: "What is the product code?",
    a: "Every piece on this site has a unique code, shown on its photo and in the quick view (for example DSET233). Quoting it tells us exactly which piece you mean.",
  },
  {
    q: "What's the difference between 14K and 22K gold?",
    a: "Karat measures gold content out of 24. 22K is 91.6% gold — rich in colour and traditional. 14K is 58.5% gold alloyed with other metals, which makes it harder-wearing; with copper it takes on the blush tone of rose gold.",
  },
  {
    q: "Can I see a piece before I buy it?",
    a: `Yes — visit ${site.name} to see and try it on. Send us the code before you come so we can have it ready for you.`,
  },
  {
    q: "How should I look after my jewellery?",
    a: "Put it on last and take it off first, store each piece separately, wipe it with a soft dry cloth after wearing, and keep it away from water and chemicals.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-ink/10 bg-sand/60 scroll-mt-16 border-t py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p data-reveal className="eyebrow">
              Questions
            </p>
            <h2
              data-reveal
              className="font-display mt-4 text-5xl leading-[0.95] font-light md:text-6xl"
            >
              Good to <em className="text-gold-deep">know</em>
            </h2>
            <p data-reveal className="text-ink/70 mt-5 max-w-xs">
              Can&apos;t find your answer? We&apos;re happy to help.
            </p>
            <a
              data-reveal
              href={whatsappLink(enquiryText())}
              target="_blank"
              rel="noopener noreferrer"
              className="border-plum/20 hover:border-plum hover:bg-plum hover:text-ivory mt-7 inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm transition-colors"
            >
              <WhatsAppIcon className="size-4" />
              Ask us
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="border-ink/12 border-t">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} data-reveal className="border-ink/12 border-b">
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={`font-display text-2xl leading-snug transition-colors duration-300 md:text-[1.7rem] ${
                          isOpen ? "text-ink" : "text-ink/75 group-hover:text-ink"
                        }`}
                      >
                        {f.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`relative grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors duration-500 ${
                          isOpen ? "border-gold bg-gold text-ivory" : "border-ink/20"
                        }`}
                      >
                        <span className="absolute h-px w-3.5 bg-current" />
                        <span
                          className={`ease-lux absolute h-3.5 w-px bg-current transition-transform duration-500 ${isOpen ? "scale-y-0 rotate-90" : ""}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    className={`ease-lux grid transition-[grid-template-rows] duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className={`text-ink/70 max-w-2xl pb-7 leading-relaxed transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
                      >
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
