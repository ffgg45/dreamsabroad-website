import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  const msg = encodeURIComponent("Hi, I want to know more about studying abroad");
  return (
    <a
      href={`https://wa.me/8801622855899?text=${msg}`}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-lift)] transition hover:scale-105"
    >
      <MessageCircle className="size-7" fill="currentColor" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
    </a>
  );
}
