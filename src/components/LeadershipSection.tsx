import Image from "next/image";

const leaders = [
  {
    name: "Mr. Daniel Molausi",
    role: "Director",
    description: "Leads with vision, integrity and a strong commitment to delivering world-class security solutions.",
    image: "/images/daniel-molausi.jpg",
    imageAlt: "Portrait of Mr. Daniel Molausi",
  },
  {
    name: "Mrs. Dorah Molausi",
    role: "Director",
    description: "Oversees daily operations with precision and dedication, ensuring excellence in service delivery.",
    image: "/images/dorah-molausi.jpg",
    imageAlt: "Portrait of Mrs. Dorah Molausi",
  },
];

export default function LeadershipSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <figure className="photo-frame relative mx-auto aspect-[3/2] w-full max-w-6xl overflow-hidden bg-[#e1e2df]">
          <Image
            src="/images/kdmd-leadership.jpg"
            alt="KDMD ARMOR directors beside a branded security vehicle"
            fill
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="object-cover"
          />
        </figure>
        <div className="mt-10 grid gap-8 sm:grid-cols-[.8fr_1.2fr] sm:items-end">
          <div>
            <p className="eyebrow text-slate">Our people, our power</p>
            <h2 className="editorial-heading mt-5 text-4xl text-navy sm:text-5xl">Board of Directors.</h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#68717b]">Leadership rooted in the values and commitments of KDMD ARMOR.</p>
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:gap-12">
          {leaders.map((leader) => (
            <article key={leader.name} className="grid grid-cols-[84px_1fr] gap-4 border-t border-navy/15 pt-5 sm:grid-cols-[88px_1fr] sm:gap-5 lg:grid-cols-[112px_1fr]">
              <div className="photo-frame relative aspect-[4/5] overflow-hidden bg-[#e1e2df]">
                <Image
                  src={leader.image}
                  alt={leader.imageAlt}
                  fill
                  sizes="(max-width: 640px) 84px, (max-width: 1024px) 88px, 112px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="eyebrow text-slate">{leader.role}</p>
                <h3 className="editorial-heading mt-3 text-2xl text-navy sm:text-3xl">{leader.name}</h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#68717b]">{leader.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
