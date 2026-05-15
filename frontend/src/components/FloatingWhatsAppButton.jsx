import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const WHATSAPP_NUMBER = '917639263815';
const PRE_FILLED_MESSAGE = 'Hello! I found you through your website and would love to learn more about your services.';

export default function FloatingWhatsAppButton() {
  const MessageCircleIcon = Icons['MessageCircle'] || Icons['HelpCircle'];

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PRE_FILLED_MESSAGE)}`;

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full shadow-md cursor-pointer"
      style={undefined}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 1.2 }}
      whileHover={{
        scale: 1.12,
        boxShadow: '0 8px 32px 0 rgba(234,199,127,0.55)',
      }}
      whileTap={{ scale: 0.95 }}
    >
      <span
        className="absolute inset-0 rounded-full"
        style={undefined}
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-[#EAC77F] opacity-40"
          animate={{ scale: [1, 1.45, 1], opacity: [0.38, 0, 0.38] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
      <span className="relative flex items-center justify-center w-16 h-16 rounded-full bg-[#EAC77F]">
        <MessageCircleIcon
          size={28}
          strokeWidth={2}
          className="text-[#173A5E]"
          aria-hidden="true"
        />
      </span>
    </motion.a>
  );
}
