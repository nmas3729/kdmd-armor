"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { company } from "@/lib/company";

export default function ServiceAreas() {
  const [selected, setSelected] = useState<string>(company.areas[0]);

  return (
    <section id="areas" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-slate">Coverage</p>
            <h2 className="editorial-heading mt-5 text-4xl text-navy sm:text-5xl">Service areas.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#68717b]">KDMD ARMOR serves Randfontein and the surrounding West Rand communities.</p>
            <div className="mt-8 flex items-start gap-3 border-t border-navy/15 pt-5">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#9a8b68]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[.12em] text-navy">Selected area</p>
                <p aria-live="polite" className="mt-1 text-sm text-[#68717b]">{selected}</p>
              </div>
            </div>
            <Link href="/contact#quote" className="focus-ring mt-7 inline-flex items-center gap-3 border-b border-navy/25 pb-2 text-sm font-semibold text-navy">
              Ask about coverage <ArrowRight size={16} />
            </Link>
          </div>
          <div>
            <ul className="grid border-l border-t border-navy/15 sm:grid-cols-2 lg:grid-cols-3">
              {company.areas.map((area) => (
                <li key={area} className="border-b border-r border-navy/15">
                  <button
                    type="button"
                    onClick={() => setSelected(area)}
                    aria-pressed={selected === area}
                    className={`focus-ring flex min-h-24 w-full items-center justify-between px-5 text-left text-base transition-colors sm:min-h-32 sm:px-6 ${selected === area ? "bg-navy text-white" : "text-navy hover:bg-[#f1f2f0]"}`}
                  >
                    {area}<span className={`font-mono text-xs ${selected === area ? "text-brand-blue" : "text-[#9a8b68]"}`}>↗</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-slate">Select an area to focus the enquiry. Contact KDMD ARMOR to discuss specific site requirements.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
