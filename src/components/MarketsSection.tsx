import Image from "next/image";

const markets = [
  "Private Businesses & Industrial Companies",
  "Shopping Malls & Commercial Complexes",
  "Schools & Educational Facilities",
  "Residential Estates & Housing Complexes",
  "Agricultural Farms & Properties",
];

export default function MarketsSection() {
  return (
    <section className="bg-[#e7e9e7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-slate">Who we protect</p>
            <h2 className="editorial-heading mt-5 text-4xl leading-tight text-navy sm:text-5xl">Security shaped around real places and people.</h2>
            <div className="photo-frame relative mt-8 aspect-[4/3] overflow-hidden bg-[#d7dad8]">
              <Image src="/images/kdmd-leadership.jpg" alt="KDMD ARMOR directors beside a company patrol vehicle" fill sizes="(max-width: 1024px) 100vw, 35vw" className="object-cover" />
            </div>
          </div>
          <ol className="border-t border-navy/15">
            {markets.map((market, index) => (
              <li key={market} className="grid gap-3 border-b border-navy/15 py-6 sm:grid-cols-[56px_1fr] sm:items-start sm:py-8">
                <span className="font-mono text-xs text-[#9a8b68]">0{index + 1}</span>
                <h3 className="max-w-xl text-xl font-medium leading-snug text-navy sm:text-2xl">{market}</h3>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
