import { site } from "@/lib/site";

/** Floating WhatsApp shortcut, bottom-right on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ANJEERA ARTS on WhatsApp"
      className="fixed bottom-4 right-4 z-[45] flex items-center gap-2.5 rounded-full border border-gold/40 bg-ink-2/95 py-2.5 pl-3 pr-4 text-[0.76rem] font-mono font-medium uppercase tracking-[0.14em] text-gold-light shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur transition-colors duration-300 hover:bg-gold hover:text-ink md:bottom-6 md:right-6"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
