"use client";

import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      className="pulse-ring fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1fad55] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(31,173,85,0.35)] transition hover:-translate-y-0.5"
      aria-label="Chat with Prime Market Solutions"
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
