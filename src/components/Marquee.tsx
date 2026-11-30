const words = ["Cocktail Rings", "14K Rose Gold", "Statement Necklaces", "22K Yellow Gold", "Heritage Sets", "Made to be Worn"];

export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap">
          <span className="px-8 font-display text-3xl font-light italic md:text-4xl">{w}</span>
          <span className="text-gold-soft" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-ink py-6 text-ivory">
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
