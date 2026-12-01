"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { additionalServices, company, primaryServices } from "@/lib/company";
import WhatsAppIcon from "@/components/WhatsAppIcon";

type SubmissionState = "idle" | "ready" | "blocked" | "error";
const services = [...primaryServices, ...additionalServices].map(({ title }) => title);

export default function QuoteSection() {
  const [state, setState] = useState<SubmissionState>("idle");
  const [feedback, setFeedback] = useState("");
  const [whatsappHref, setWhatsappHref] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const values = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      propertyType: String(formData.get("propertyType") ?? "").trim(),
      service: String(formData.get("service") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    if (Object.values(values).some((value) => !value)) {
      setState("error");
      setFeedback("Complete each required field before continuing.");
      return;
    }

    if (!/^[+()0-9\s-]{7,40}$/.test(values.phone) || values.phone.replace(/\D/g, "").length < 7) {
      setState("error");
      setFeedback("Enter a valid phone number before continuing.");
      form.querySelector<HTMLInputElement>('[name="phone"]')?.focus();
      return;
    }

    const message = [
      "Hello KDMD ARMOR,",
      "",
      "I would like to request a security quote.",
      "",
      `Full name: ${values.name}`,
      `Phone number: ${values.phone}`,
      `Email address: ${values.email}`,
      `Property or site type: ${values.propertyType}`,
      `Service required: ${values.service}`,
      "",
      "Security requirements:",
      values.message,
    ].join("\n");
    const href = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setWhatsappHref(href);
    setFeedback("");

    const whatsappWindow = window.open(href, "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setState("ready");
      return;
    }

    setState("blocked");
    setFeedback("Your browser blocked the new window. Use the link below to continue to WhatsApp.");
  }

  return (
    <section id="quote" className="bg-[#e7e9e7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow text-slate">Get in touch</p>
            <h2 className="editorial-heading mt-5 text-4xl leading-[1.08] text-navy sm:text-5xl lg:text-6xl">Request a security quote.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[#68717b]">Tell us about your property and security requirements. The KDMD ARMOR team will discuss the next steps with you.</p>
            <div className="mt-10 space-y-6 border-t border-navy/15 pt-7">
              <div className="flex gap-4">
                <Phone size={18} className="mt-1 shrink-0 text-[#9a8b68]" aria-hidden="true" />
                <div className="space-y-2">
                  {company.phones.map((phone) => <a key={phone.href} href={phone.href} className="focus-ring block w-fit text-sm font-medium text-navy">{phone.display}</a>)}
                </div>
              </div>
              <div className="flex gap-4">
                <Mail size={18} className="mt-1 shrink-0 text-[#9a8b68]" aria-hidden="true" />
                <div className="space-y-2">
                  {company.emails.map((email) => <a key={email.href} href={email.href} className="focus-ring block w-fit break-all text-sm text-navy">{email.display}</a>)}
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin size={18} className="mt-1 shrink-0 text-[#9a8b68]" aria-hidden="true" />
                <div className="space-y-2 text-sm leading-6 text-[#68717b]">
                  {company.addresses.map((address) => <p key={address}>{address}</p>)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit}>
                <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-navy">
                    Full name <span aria-hidden="true" className="text-[#9a8060]">*</span>
                    <input name="name" autoComplete="name" required maxLength={120} className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-navy" />
                  </label>
                  <label className="block text-sm font-medium text-navy">
                    Email address <span aria-hidden="true" className="text-[#9a8060]">*</span>
                    <input name="email" type="email" autoComplete="email" required maxLength={254} className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-navy" />
                  </label>
                  <label className="block text-sm font-medium text-navy">
                    Phone number <span aria-hidden="true" className="text-[#9a8060]">*</span>
                    <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={40} className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-navy" />
                  </label>
                  <label className="block text-sm font-medium text-navy">
                    Property type <span aria-hidden="true" className="text-[#9a8060]">*</span>
                    <select name="propertyType" required defaultValue="" className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-navy">
                      <option value="" disabled>Select property type</option>
                      <option>Business or industrial</option>
                      <option>School or educational facility</option>
                      <option>Residential estate or complex</option>
                      <option>Farm or agricultural property</option>
                      <option>Event or personal protection</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-navy sm:col-span-2">
                    Service needed <span aria-hidden="true" className="text-[#9a8060]">*</span>
                    <select name="service" required defaultValue="" className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-navy">
                      <option value="" disabled>Select a service</option>
                      {services.map((service) => <option key={service}>{service}</option>)}
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-navy sm:col-span-2">
                    Message / requirements <span aria-hidden="true" className="text-[#9a8060]">*</span>
                    <textarea name="message" required maxLength={4000} rows={5} className="mt-2 w-full resize-y border border-navy/20 bg-white px-4 py-3 text-sm leading-6 text-navy outline-none focus:border-navy" />
                  </label>
                </div>
                {state === "error" && (
                  <p role="alert" className="mt-5 border-l-2 border-[#a45a3d] bg-[#a45a3d]/5 px-4 py-3 text-sm leading-6 text-[#793f2c]">{feedback}</p>
                )}
                {state === "ready" && (
                  <p role="status" aria-live="polite" className="mt-5 border-l-2 border-[#1fae61] bg-[#1fae61]/5 px-4 py-3 text-sm leading-6 text-navy">
                    WhatsApp is ready with your pre-filled message. Review it there and tap Send to submit your quote request.
                  </p>
                )}
                {state === "blocked" && (
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="focus-ring mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-[#1fae61] underline-offset-4">
                    <WhatsAppIcon size={17} />
                    Continue to WhatsApp
                  </a>
                )}
                <button type="submit" className="focus-ring mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-navy px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#26384a] sm:w-auto">
                  Request a Quote via WhatsApp
                  <WhatsAppIcon size={18} />
                </button>
                <p className="mt-4 text-xs leading-5 text-slate">Your details are included in a message to WhatsApp. Review it and tap Send there to submit your enquiry.</p>
            </form>
          </div>
        </div>
        <p className="mt-10 border-t border-navy/15 pt-5 text-xs text-[#68717b]">PSIRA Member · Registration No. {company.registration}</p>
      </div>
    </section>
  );
}
