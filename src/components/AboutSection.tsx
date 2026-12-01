import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const pillars = [
  ["01", "24/7 Vigilance", "Round-the-clock guarding and monitoring, day and night."],
  ["02", "Qualified Personnel", "Trained, disciplined and professional security officers."],
  ["03", "Rapid Response", "Fast reaction when incidents happen on your property."],
  ["04", "Tailored Security Plans", "Protection designed around your site and risks."],
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-warm-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div className="max-w-xl">
            <p className="eyebrow text-slate">About KDMD ARMOR</p>
            <h2 className="editorial-heading mt-5 text-4xl leading-[1.08] text-navy sm:text-5xl lg:text-6xl">A trusted name in private security.</h2>
            <p className="mt-7 text-base leading-7 text-[#525b65]">
              KDMD ARMOR is a private security provider committed to safeguarding businesses, communities and properties across the West Rand. We combine disciplined officers, local knowledge and dependable service so our clients can focus on what matters — knowing their people and assets are protected.
            </p>
            <p className="mt-4 text-base leading-7 text-[#525b65]">
              Our approach is practical and personal: understand the site, build a considered plan, and deliver consistent service with integrity.
            </p>
            <Link href="/about" className="focus-ring mt-7 inline-flex items-center gap-3 border-b border-navy/25 pb-2 text-sm font-semibold text-navy transition hover:border-navy">
              Discover KDMD ARMOR <ArrowRight size={16} />
            </Link>
          </div>
          <figure className="photo-frame relative min-h-[360px] overflow-hidden bg-[#d6d9d8] sm:min-h-[480px]">
            <Image src="/images/kdmd-leadership.jpg" alt="KDMD ARMOR directors with a branded patrol vehicle" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-center" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent px-6 pb-5 pt-20 text-xs tracking-wide text-white/85">KDMD ARMOR leadership and branded patrol vehicle</figcaption>
          </figure>
        </div>
        <div className="mt-16 border-t border-navy/15 pt-8 sm:mt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-[.14em] text-navy">Our security philosophy</h3>
            <p className="text-sm text-slate">People, preparation and presence.</p>
          </div>
          <div className="grid border-t border-navy/15 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(([number, title, description]) => (
              <article key={number} className="border-b border-navy/15 py-6 sm:px-5 sm:first:pl-0 lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0">
                <p className="font-mono text-xs text-[#8d8061]">{number}</p>
                <h4 className="mt-4 text-lg font-semibold text-navy">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-[#68717b]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
