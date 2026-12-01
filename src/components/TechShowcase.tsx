const capabilities = [
  {
    number: "01",
    name: "AI Analytics",
    copy: "Unlike traditional cameras that only record, AI monitoring watches for specific behaviours — such as a person climbing a fence — and alerts the team.",
  },
  {
    number: "02",
    name: "GPS Verification",
    copy: "Geofencing and GPS pings help verify guard locations and patrol activity at the required times.",
  },
  {
    number: "03",
    name: "Cloud Reporting",
    copy: "Digital reports include time-stamped photographs and GPS coordinates, making activity easier for clients to review.",
  },
];

export default function TechShowcase() {
  return (
    <section className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">Technology in practice</p>
            <h2 className="editorial-heading mt-5 max-w-3xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">Intelligence Behind Every Layer of Protection.</h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-white/65 lg:justify-self-end">
            Technology supports the work of professional security teams: helping monitor activity, confirm patrols and share clearer operational records.
          </p>
        </div>
        <div className="mt-14 border-t border-white/20">
          {capabilities.map((item) => (
            <article key={item.number} className="grid gap-4 border-b border-white/20 py-7 sm:grid-cols-[70px_.65fr_1fr] sm:items-start sm:gap-8 lg:py-9">
              <p className="font-mono text-xs text-metal">{item.number}</p>
              <h3 className="text-xl font-medium text-white sm:text-2xl">{item.name}</h3>
              <p className="max-w-2xl text-sm leading-7 text-white/65 sm:text-base">{item.copy}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-5 text-white/45">Operational features are presented as published by KDMD ARMOR. Specific configurations may depend on the service and site.</p>
      </div>
    </section>
  );
}
