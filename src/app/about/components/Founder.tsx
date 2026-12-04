import { site } from "@/data/site";

const credentials = [
  {
    field: "Jewellery Designing",
    school: "Jewellery Product Development Centre (JPDC)",
    place: "Jhandewalan, New Delhi",
  },
  {
    field: "Diamond Grading Diploma",
    school: "Indian Diamond Institute (IDI)",
    place: "Surat",
  },
  {
    field: "Gem Identification",
    school: "Gem Testing Laboratory (GTL)",
    place: "Jaipur",
  },
];

export default function Founder() {
  return (
    <section id="founder" className="bg-ivory relative scroll-mt-0 overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p data-reveal className="eyebrow">
              Meet founder {site.founder}
            </p>
            <h2
              data-reveal
              className="font-display mt-4 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.98] font-light"
            >
              Expertise earned <em className="text-gold-deep">through education</em>
            </h2>
          </div>
          <p
            data-reveal
            className="text-ink/70 text-[1.05rem] leading-relaxed lg:col-span-6 lg:col-start-7 lg:self-end"
          >
            Entering the jewellery trade as a first-generation founder meant building credibility
            through formal technical mastery. {site.founder} trained across three of India&apos;s
            premier jewellery and gemological institutions.
          </p>
        </div>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {credentials.map((c, i) => (
            <li
              key={c.field}
              data-reveal
              className="group border-gold/30 ease-lux relative overflow-hidden border bg-[#fdfaf5] px-7 pt-8 pb-9 transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_50px_-30px_rgb(44_21_50/0.45)]"
            >
              <span
                aria-hidden="true"
                className="bg-gold/60 absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
              />
              <span className="font-display text-gold-deep text-sm italic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-2 text-[1.85rem] leading-tight">{c.field}</h3>
              <p className="text-ink/75 mt-4 text-[0.95rem] leading-snug">{c.school}</p>
              <p className="text-ink/50 mt-1 text-xs tracking-[0.2em] uppercase">{c.place}</p>
            </li>
          ))}
        </ol>

        <p
          data-reveal
          className="font-display text-ink/80 border-gold mx-auto mt-14 max-w-3xl border-l-2 pl-6 text-[clamp(1.3rem,2.2vw,1.75rem)] leading-snug italic"
        >
          Because our founder is both a trained designer and a certified diamond grader, every piece
          at {site.name} is crafted with an eye for aesthetics and evaluated at strict technical
          standards before it ever reaches a client.
        </p>
      </div>
    </section>
  );
}
