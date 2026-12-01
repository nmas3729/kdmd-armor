import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { additionalServices, primaryServices } from "@/lib/company";
import Reveal from "@/components/Reveal";

export default function ServicesGrid({ full = false }: { full?: boolean }) {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow text-slate">What we do</p>
            <h2 className="editorial-heading mt-5 text-4xl leading-[1.08] text-navy sm:text-5xl lg:text-6xl">Security, planned around your world.</h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-[#626c77]">
            Professional protection designed around the property, people and operating needs of each client.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-12">
          <figure className="photo-frame relative min-h-[320px] overflow-hidden bg-[#d7dad8] lg:min-h-[570px]">
            <Image src="/images/kdmd-fleet.png" alt="KDMD ARMOR branded patrol vehicle" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover object-center" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent px-6 pb-5 pt-20 text-xs tracking-wide text-white/85">KDMD ARMOR · Professional · Reliable · Trusted</figcaption>
          </figure>

          <div>
            <p className="eyebrow text-slate">Core protection</p>
            <div className="mt-3 border-t border-navy/15">
              {primaryServices.map((service, index) => (
                <Reveal key={service.title} delay={index * 0.04}>
                <article className="grid gap-3 border-b border-navy/15 py-5 sm:grid-cols-[52px_1fr_auto] sm:items-start sm:gap-5">
                  <span className="font-mono text-xs text-[#9a8b68]">0{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-navy">{service.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-[#68717b]">{service.description}</p>
                  </div>
                  <Link href="/contact#quote" aria-label={`Enquire about ${service.title}`} className="focus-ring mt-1 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-[#47677d]">
                    Enquire <ArrowRight size={15} />
                  </Link>
                </article>
                </Reveal>
              ))}
            </div>

            {full && (
              <div className="mt-10">
                <p className="eyebrow text-slate">Additional services</p>
                <div className="mt-3 border-t border-navy/15">
                  {additionalServices.map((service, index) => (
                    <Reveal key={service.title} delay={index * 0.025}>
                    <article className="grid gap-2 border-b border-navy/15 py-4 sm:grid-cols-[52px_1fr_auto] sm:items-center sm:gap-5">
                      <span className="font-mono text-xs text-[#9a8b68]">{String(index + 5).padStart(2, "0")}</span>
                      <div>
                        <h3 className="text-base font-semibold text-navy">{service.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-[#68717b]">{service.description}</p>
                      </div>
                      <Link href="/contact#quote" aria-label={`Enquire about ${service.title}`} className="focus-ring inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-[#47677d]">
                        Enquire <ArrowRight size={15} />
                      </Link>
                    </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
            {!full && (
              <Link href="/services" className="focus-ring mt-6 inline-flex items-center gap-3 border-b border-navy/25 pb-2 text-sm font-semibold text-navy">
                View all security services <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
