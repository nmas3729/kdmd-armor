import { company } from "@/lib/company";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function WhatsAppButton() {
  return (
    <a
      href={company.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KDMD ARMOR on WhatsApp"
      className="focus-ring fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#158c4c] shadow-lg transition-colors hover:bg-[#116f3d] sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
