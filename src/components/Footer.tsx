import Image from "next/image";
import Link from "next/link";
import { company, primaryServices } from "@/lib/company";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.2fr_.8fr_1.1fr_.85fr_1fr] lg:px-10 lg:py-16">
        <div>
          <Link href="/" aria-label="KDMD ARMOR home" className="focus-ring inline-flex bg-white p-2">
            <Image src="/images/kdmd-logo.png" alt="KDMD ARMOR" width={858} height={657} className="h-[66px] w-[86px] object-contain" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/65">{company.tagline} PSIRA-registered security services built on integrity, professionalism, reliability and vigilance.</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[.16em] text-metal">Quick links</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About us</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/service-areas" className="hover:text-white">Service areas</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[.16em] text-metal">Security services</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {primaryServices.map((service) => <li key={service.title}><Link href="/services" className="hover:text-white">{service.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[.16em] text-metal">Service areas</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {company.areas.map((area) => <li key={area}><Link href="/service-areas" className="hover:text-white">{area}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[.16em] text-metal">Contact</h2>
          <div className="mt-5 space-y-3 text-sm text-white/70">
            {company.phones.map((phone) => <p key={phone.href}><a href={phone.href} className="hover:text-white">{phone.display}</a></p>)}
            {company.emails.map((email) => <p key={email.href} className="break-all"><a href={email.href} className="hover:text-white">{email.display}</a></p>)}
            {company.addresses.map((address) => <p key={address} className="leading-6">{address}</p>)}
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-5 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© 2026 {company.legalName}. All rights reserved.</p>
          <p>Design &amp; hosted by <a href="https://sihleb.co.za/" target="_blank" rel="noopener noreferrer" className="text-white/70 underline decoration-white/25 underline-offset-2 transition hover:text-white hover:decoration-white">SihleB Digital Studio</a></p>
          <p>PSIRA Registration No. {company.registration}</p>
        </div>
      </div>
    </footer>
  );
}
