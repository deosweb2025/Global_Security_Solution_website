import { siteData } from "../../data/siteData";
import { Phone } from "lucide-react";
import WhatsAppIcon from "../common/WhatsAppIcon";

export default function FloatingCallButton() {
  const phone = siteData.contact.primaryPhone;
  const whatsappUrl = siteData.contact.whatsappLink;

  return (
    <div
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 select-none"
      role="region"
      aria-label="Quick contact shortcuts"
    >
      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Global Security Solution"
        className="group relative flex items-center justify-center p-3.5 sm:p-4 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-[0_8px_25px_rgba(16,185,129,0.45)] hover:shadow-[0_10px_30px_rgba(16,185,129,0.65)] hover:scale-105 active:scale-95 transition-all duration-300 border border-emerald-300/40"
      >
        <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-semibold text-xs sm:text-sm pl-0 group-hover:pl-2">
          WhatsApp Us
        </span>
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400"></span>
        </span>
      </a>

      {/* Floating Phone Call Button */}
      <a
        href={`tel:${phone}`}
        aria-label={`Call Global Security Solution at ${phone}`}
        className="group relative flex items-center justify-center p-3.5 sm:p-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 shadow-[0_8px_25px_rgba(245,158,11,0.45)] hover:shadow-[0_10px_30px_rgba(245,158,11,0.65)] hover:scale-105 active:scale-95 transition-all duration-300 border border-amber-300/50"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold text-xs sm:text-sm pl-0 group-hover:pl-2">
          Call Now
        </span>
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-400"></span>
        </span>
      </a>
    </div>
  );
}

