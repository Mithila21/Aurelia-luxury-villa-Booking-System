import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat({ whatsappUrl }) {
  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      aria-label="Chat with Aurelia Sanctuary Concierge on WhatsApp"
      className="fixed bottom-6 right-6 z-40 bg-[#1A2F26] hover:bg-[#13221B] text-[#F9F7F2] border border-[#B89B5E]/40 shadow-[0_14px_34px_rgba(20,34,28,0.35)] px-4 sm:px-5 py-3.5 flex items-center gap-3 transition-all duration-300 group"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B89B5E] opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#B89B5E]" />
      </span>
      <MessageCircle className="w-4 h-4 text-[#B89B5E] transition-transform duration-300 group-hover:scale-110" />
      <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] font-medium">
        WhatsApp Concierge
      </span>
    </motion.a>
  );
}