import { company } from "@/lib/company";

export default function TrustStrip() {
  return (
    <section aria-label="KDMD ARMOR credentials and values" className="bg-[#e6e8e7] text-navy">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="text-xs font-semibold tracking-[.08em]">PSIRA REGISTERED SECURITY SERVICE PROVIDER</p>
          <p className="mt-1 text-xs text-navy/60">Private Security Industry Regulatory Authority · Reg No. {company.registration}</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-[.13em] text-navy/70 sm:gap-x-8" aria-label="Company values">
          {company.values.map((value) => <li key={value}>{value}</li>)}
        </ul>
      </div>
    </section>
  );
}
