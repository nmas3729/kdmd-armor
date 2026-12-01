import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[88svh] items-end overflow-hidden rounded-2xl bg-navy text-white sm:min-h-[84svh] lg:min-h-[90svh]">
      <Image
        src="/images/kdmd-fleet.png"
        alt="KDMD ARMOR branded security vehicle"
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,16,29,.94)_0%,rgba(6,16,29,.8)_42%,rgba(6,16,29,.35)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy/70 to-transparent" />
      <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-20 pt-40 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <Reveal className="max-w-4xl">
          <p className="eyebrow mb-7 flex items-center gap-3 text-white/80">
            <span className="h-px w-9 bg-metal" />
            Private Security · Randfontein &amp; West Rand
          </p>
          <h1 className="editorial-heading max-w-4xl text-[clamp(3.2rem,7.3vw,7.25rem)] leading-[.99]">
            Protection Built on Trust. <span className="text-brand-blue">Security Delivered with Excellence.</span>
          </h1>
          <p className="mt-7 max-w-[660px] text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            Professional private security solutions protecting businesses, residential estates, farms and institutions across the West Rand.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact#quote" className="focus-ring inline-flex items-center justify-center gap-3 bg-brand-blue px-6 py-4 text-sm font-semibold text-navy transition-colors hover:bg-white">
              Request a Security Quote<ArrowRight size={16} />
            </Link>
            <Link href="/services" className="focus-ring inline-flex items-center justify-center border border-white/45 px-6 py-4 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10">
              Explore Our Services
            </Link>
          </div>
        </Reveal>
        <div className="mt-16 flex flex-col gap-5 border-t border-white/25 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-1 flex h-7 w-7 items-center justify-center border border-brand-blue/70 text-brand-blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true"><path d="M12 2.8 19 5.6v5.6c0 5-3 8-7 10-4-2-7-5-7-10V5.6l7-2.8Z"/><path d="m9 12 2 2 4-5"/></svg>
            </span>
            <div>
              <p className="text-sm font-semibold text-white">PSIRA Registered Security Service Provider</p>
              <p className="mt-1 text-xs tracking-wide text-white/60">Private Security Industry Regulatory Authority · Reg No. 5143508</p>
            </div>
          </div>
          <Link href="/service-areas" className="focus-ring inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            Coverage across the West Rand <ArrowDown size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
