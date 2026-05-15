import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const MapPin = Icons['MapPin'] || Icons['HelpCircle'];
const Phone = Icons['Phone'] || Icons['HelpCircle'];
const Clock = Icons['Clock'] || Icons['HelpCircle'];
const Instagram = Icons['Instagram'] || Icons['HelpCircle'];
const ExternalLink = Icons['ExternalLink'] || Icons['HelpCircle'];
const Mail = Icons['Mail'] || Icons['HelpCircle'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

const mapVariants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: 'easeOut', delay: 0.3 },
  },
};

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full bg-gradient-to-br from-[#F7F4EE] via-[#EEF2F7] to-[#F0EDE6] py-20 md:py-28 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{}}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#173A5E" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <p className="text-xs font-inter font-semibold tracking-[0.22em] uppercase text-[#EAC77F] mb-3">
            Find Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#173A5E] leading-tight">
            Get in Touch
          </h2>
          <div className="mx-auto mt-5 h-px w-20 bg-[#EAC77F] rounded-full" />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-0 md:gap-0 items-stretch bg-white rounded-2xl shadow-md overflow-hidden">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex-1 p-8 md:p-10 lg:p-14 flex flex-col justify-center space-y-7"
          >
            <motion.div variants={itemVariants} className="flex items-start gap-4">
              <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg bg-[#EAF0F8] flex items-center justify-center">
                <MapPin size={18} strokeWidth={1.8} className="text-[#173A5E]" />
              </div>
              <div>
                <p className="text-xs font-inter font-semibold tracking-widest uppercase text-[#EAC77F] mb-1">
                  Address
                </p>
                <p className="font-inter text-[#173A5E] text-sm leading-relaxed font-medium">
                  Sanjay Arts — Photo Lab & Events<br />
                  11, Beach Road, Near Velankanni Shrine,<br />
                  Tharangambadi — 609 307,<br />
                  Tamil Nadu, India
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="h-px bg-gradient-to-r from-[#EAC77F]/60 via-[#EAC77F]/30 to-transparent" />
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-start gap-4">
              <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg bg-[#EAF0F8] flex items-center justify-center">
                <Phone size={18} strokeWidth={1.8} className="text-[#173A5E]" />
              </div>
              <div>
                <p className="text-xs font-inter font-semibold tracking-widest uppercase text-[#EAC77F] mb-1">
                  Phone
                </p>
                <a
                  href="tel:+919876543210"
                  className="font-inter text-[#173A5E] text-base font-bold tracking-wide hover:text-[#EAC77F] transition-colors duration-200"
                >
                  +91 98765 43210
                </a>
                <p className="font-inter text-[#4A6A8A] text-sm mt-0.5">
                  +91 94440 12345
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="h-px bg-gradient-to-r from-[#EAC77F]/60 via-[#EAC77F]/30 to-transparent" />
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-start gap-4">
              <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg bg-[#EAF0F8] flex items-center justify-center">
                <Clock size={18} strokeWidth={1.8} className="text-[#173A5E]" />
              </div>
              <div>
                <p className="text-xs font-inter font-semibold tracking-widest uppercase text-[#EAC77F] mb-1">
                  Open Hours
                </p>
                <div className="space-y-0.5">
                  <p className="font-inter text-[#173A5E] text-sm font-medium">
                    Mon – Sat: <span className="font-semibold">9:00 AM – 7:30 PM</span>
                  </p>
                  <p className="font-inter text-[#173A5E] text-sm font-medium">
                    Sunday: <span className="font-semibold">10:00 AM – 4:00 PM</span>
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="h-px bg-gradient-to-r from-[#EAC77F]/60 via-[#EAC77F]/30 to-transparent" />
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-start gap-4">
              <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg bg-[#EAF0F8] flex items-center justify-center">
                <Mail size={18} strokeWidth={1.8} className="text-[#173A5E]" />
              </div>
              <div>
                <p className="text-xs font-inter font-semibold tracking-widest uppercase text-[#EAC77F] mb-1">
                  Email
                </p>
                <a
                  href="mailto:hello@sanjayarts.in"
                  className="font-inter text-[#173A5E] text-sm font-medium hover:text-[#EAC77F] transition-colors duration-200"
                >
                  hello@sanjayarts.in
                </a>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="h-px bg-gradient-to-r from-[#EAC77F]/60 via-[#EAC77F]/30 to-transparent" />
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="https://instagram.com/sanjayarts_tharangambadi"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -1 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="flex items-center gap-2.5 px-5 py-3 rounded-xl border border-[#EAC77F]/50 bg-[#FDFAF4] hover:bg-[#EAC77F]/10 transition-colors duration-200 group"
              >
                <Instagram size={17} strokeWidth={1.8} className="text-[#EAC77F] group-hover:text-[#173A5E] transition-colors duration-200" />
                <span className="font-inter text-sm font-semibold text-[#173A5E] tracking-wide">
                  @sanjayarts_tharangambadi
                </span>
              </motion.a>

              <motion.a
                href="https://www.justdial.com/Tharangambadi/Sanjay-Arts"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -1 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="flex items-center gap-2.5 px-5 py-3 rounded-xl border border-[#173A5E]/20 bg-[#F2F6FB] hover:bg-[#173A5E]/5 transition-colors duration-200 group"
              >
                <ExternalLink size={17} strokeWidth={1.8} className="text-[#173A5E] group-hover:text-[#EAC77F] transition-colors duration-200" />
                <span className="font-inter text-sm font-semibold text-[#173A5E] underline underline-offset-2 decoration-[#173A5E]/40 group-hover:decoration-[#EAC77F] tracking-wide">
                  View on Justdial
                </span>
              </motion.a>
            </motion.div>
          </motion.div>

          <div className="hidden md:flex items-stretch">
            <div className="w-px bg-gradient-to-b from-transparent via-[#EAC77F] to-transparent my-10 opacity-60" />
          </div>
          <div className="block md:hidden mx-8">
            <div className="h-px bg-gradient-to-r from-transparent via-[#EAC77F] to-transparent opacity-60" />
          </div>

          <motion.div
            variants={mapVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex-1 p-8 md:p-10 lg:p-14 flex items-center justify-center"
          >
            <div className="w-full rounded-xl overflow-hidden shadow-md border border-[#E8E2D8] bg-[#EEF2F7] min-h-72 md:min-h-80 lg:min-h-96 relative">
              <iframe
                title="Sanjay Arts Location — Tharangambadi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.0!2d79.8530!3d11.0260!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5528!2sTharangambadi!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="absolute inset-0 w-full h-full border-0 rounded-xl"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 pointer-events-none rounded-xl ring-1 ring-inset ring-[#EAC77F]/20" />
            </div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5, ease: 'easeOut' }}
          className="text-center font-inter text-xs text-[#4A6A8A]/70 mt-8 tracking-wide"
        >
          Tharangambadi — a coastal gem on the Coromandel Coast, Tamil Nadu.
        </motion.p>
      </div>
    </section>
  );
}
