import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import coastalImg from '../assets/coastal_india_heritage_architecture.jpg';

const WhatsAppIcon = Icons['MessageCircle'] || Icons['HelpCircle'];
const ArrowRightIcon = Icons['ArrowRight'] || Icons['HelpCircle'];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: 'easeOut',
    },
  },
};

export default function HeroSection() {
  return (
    <section
      className="relative flex items-center justify-center min-h-screen w-full overflow-hidden"
      aria-label="Hero section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d2540] via-[#173A5E] to-[#1a4a78]" />

      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #EAC77F 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <motion.img
        src={coastalImg}
        alt="Coastal heritage background"
        className="absolute bottom-0 right-0 w-[520px] max-w-[55vw] h-auto object-contain object-bottom-right select-none pointer-events-none"
        style={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.5 }}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#EAC77F]/30 to-transparent" />

      <div className="absolute top-1/4 left-8 w-px h-24 bg-gradient-to-b from-transparent via-[#EAC77F]/25 to-transparent hidden lg:block" />
      <div className="absolute top-1/3 right-8 w-px h-16 bg-gradient-to-b from-transparent via-[#EAC77F]/15 to-transparent hidden lg:block" />

      <motion.div
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-12 lg:px-16 py-24 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className="mb-6">
          <span className="inline-block text-[#EAC77F] text-xs font-inter font-semibold tracking-[0.25em] uppercase border border-[#EAC77F]/30 rounded-full px-5 py-2 bg-[#EAC77F]/5">
            Tharangambadi · Est. 2010
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-playfair text-white text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-2"
        >
          Sanjay Arts
        </motion.h1>

        <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-12 bg-[#EAC77F]/50" />
          <span className="font-playfair text-[#EAC77F] text-xl md:text-2xl lg:text-3xl italic font-light tracking-wide">
            Collective
          </span>
          <div className="h-px w-12 bg-[#EAC77F]/50" />
        </motion.div>

        <motion.div variants={fadeUp} className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#EAC77F] to-transparent mx-auto mb-8" />

        <motion.p
          variants={fadeUp}
          className="font-inter text-white/75 text-base md:text-lg lg:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-4"
        >
          Photography Lab · Event Management · Wedding Planning
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="font-inter text-white/55 text-sm md:text-base font-light leading-relaxed max-w-xl mx-auto mb-12"
        >
          Where the Bay of Bengal meets timeless artistry. Capturing moments,
          crafting celebrations, and weaving memories along the Coromandel Coast.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
        >
          <motion.a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-[#EAC77F] text-[#173A5E] font-inter font-semibold text-sm tracking-wide px-8 py-4 rounded-full shadow-md hover:bg-[#f0d49a] transition-colors duration-200 w-full sm:w-auto min-w-[200px]"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            aria-label="Contact us on WhatsApp"
          >
            <WhatsAppIcon size={17} strokeWidth={2.2} />
            WhatsApp Us
          </motion.a>

          <motion.a
            href="/#gallery"
            className="inline-flex items-center justify-center gap-2.5 bg-transparent text-white font-inter font-medium text-sm tracking-wide px-8 py-4 rounded-full border border-white/30 hover:border-[#EAC77F]/60 hover:text-[#EAC77F] transition-colors duration-200 w-full sm:w-auto min-w-[200px]"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            aria-label="View our portfolio gallery"
          >
            View Portfolio
            <ArrowRightIcon size={15} strokeWidth={2} />
          </motion.a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-16 flex items-center justify-center gap-8 md:gap-12"
        >
          {[
            { value: '12+', label: 'Years of Craft' },
            { value: '800+', label: 'Weddings Captured' },
            { value: '1200+', label: 'Events Managed' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="font-playfair text-[#EAC77F] text-2xl md:text-3xl font-bold">
                {stat?.value}
              </span>
              <span className="font-inter text-white/45 text-xs tracking-wider uppercase">
                {stat?.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.6, ease: 'easeOut' }}
      >
        <span className="font-inter text-white/30 text-[10px] tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-[#EAC77F]/40 to-transparent"
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}