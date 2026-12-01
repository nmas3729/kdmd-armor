import Image from "next/image";

const commitments = [
  "Highly trained and vetted professionals",
  "Advanced technology and equipment",
  "24/7 reliable and rapid response",
  "Tailored solutions to meet your needs",
  "Strong local presence and support",
];

export default function FleetAndMission() {
  return (
    <>
      <section className="bg-warm-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-slate">Our fleet</p>
              <h2 className="editorial-heading mt-5 text-4xl text-navy sm:text-5xl lg:text-6xl">Ready to respond.</h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-[#68717b]">Professional · Reliable · Trusted</p>
          </div>
          <figure className="photo-frame relative mt-9 aspect-[16/8] min-h-[280px] w-full overflow-hidden bg-[#d7dad8]">
            <Image src="/images/kdmd-fleet.png" alt="KDMD ARMOR branded patrol vehicle and vehicle details" fill sizes="100vw" className="object-cover object-center" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent px-6 pb-5 pt-20 text-xs tracking-wide text-white/85">KDMD ARMOR branded fleet · Company image</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-[#e7e9e7] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-24 lg:px-10">
          <div>
            <p className="eyebrow text-slate">Mission &amp; vision</p>
            <h2 className="editorial-heading mt-5 text-4xl leading-[1.08] text-navy sm:text-5xl">Protected, Prepared, Powerful.</h2>
          </div>
          <div className="space-y-9">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#8d8061]">Our mission</p>
              <p className="editorial-heading mt-3 text-2xl leading-snug text-navy sm:text-3xl">To provide world-class security solutions that protect, empower and create safe environments for our clients and communities.</p>
            </div>
            <div className="border-t border-navy/15 pt-7">
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#8d8061]">Our vision</p>
              <p className="editorial-heading mt-3 text-2xl leading-snug text-navy sm:text-3xl">To be the most trusted security partner, recognised for excellence, reliability and innovation.</p>
            </div>
            <ul className="grid gap-x-8 gap-y-3 border-t border-navy/15 pt-7 sm:grid-cols-2">
              {commitments.map((item) => <li key={item} className="flex gap-3 text-sm text-[#525b65]"><span className="text-[#9a8b68]">—</span>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
