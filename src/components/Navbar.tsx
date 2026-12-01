"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { company } from "@/lib/company";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", children: [
    "Commercial & Business Security",
    "Educational Institution Security",
    "Residential & Estate Security",
    "Agricultural & Farm Protection",
    "Static & Manned Guarding",
    "Mobile Patrols",
    "Alarm Response & Keyholding",
    "Access Control",
    "Camera & Alarm Installation",
    "Event Security",
    "Risk Assessment",
    "VIP Protection",
  ] },
  { label: "Service Areas", href: "/service-areas" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy text-white transition-shadow duration-300 ${scrolled ? "shadow-lg shadow-black/15" : ""}`}>
      <nav className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between gap-5 px-4 sm:px-7 lg:h-[94px] lg:px-10" aria-label="Main navigation">
        <Link href="/" className="focus-ring flex shrink-0 items-center" aria-label="KDMD ARMOR home">
          <Image
            src="/images/kdmd-logo.png"
            alt="KDMD ARMOR — Your safety is our priority"
            width={858}
            height={657}
            className="h-[58px] w-[76px] object-contain sm:h-[66px] sm:w-[86px] lg:h-[76px] lg:w-[100px]"
          />
        </Link>

        <div className="hidden items-center gap-6 xl:flex">
          <Link href="/" className="nav-link">Home</Link>
          {navigation.map((item) => item.children ? (
            <details key={item.href} className="group relative">
              <summary className="nav-link flex cursor-pointer list-none items-center gap-1.5">
                {item.label}<ChevronDown size={14} className="transition group-open:rotate-180" />
              </summary>
              <div className="absolute left-0 top-full z-50 mt-5 w-80 border border-white/10 bg-[#111D2B] py-3 shadow-xl">
                {item.children.map((service) => (
                  <Link key={service} href="/services" className="block px-5 py-2.5 text-sm text-white/75 transition hover:bg-white/5 hover:text-white">{service}</Link>
                ))}
              </div>
            </details>
          ) : (
            <Link key={item.href} href={item.href} className="nav-link">{item.label}</Link>
          ))}
          <Link href="/contact" className="nav-link">Contact Us</Link>
        </div>

        <div className="ml-auto hidden items-center gap-5 xl:flex">
          <a href={company.phones[0].href} className="text-sm text-white/75 transition hover:text-white">{company.phones[0].display}</a>
          <Link href="/contact#quote" className="bg-brand-blue px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white focus-ring">Request a Quote</Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="focus-ring ml-auto inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white xl:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-navigation" className="border-t border-white/10 bg-[#111D2B] px-5 py-5 xl:hidden">
          <div className="mx-auto flex max-w-2xl flex-col">
            {[["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Service Areas", "/service-areas"], ["Contact Us", "/contact"]].map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-[15px] text-white/85">{label}</Link>
            ))}
            <a href={company.phones[0].href} className="py-4 text-sm text-white/70">{company.phones[0].display}</a>
            <Link href="/contact#quote" onClick={() => setOpen(false)} className="mt-2 bg-brand-blue px-5 py-3.5 text-center font-semibold text-navy">Request a Quote</Link>
          </div>
        </div>
      )}
    </header>
  );
}
