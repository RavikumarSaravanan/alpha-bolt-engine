import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/#contact' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const MapPinIcon = Icons['MapPin'] || Icons['HelpCircle'];
  const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];
  const MailIcon = Icons['Mail'] || Icons['HelpCircle'];
  const InstagramIcon = Icons['Instagram'] || Icons['HelpCircle'];
  const FacebookIcon = Icons['Facebook'] || Icons['HelpCircle'];

  return (
    <footer className="relative w-full bg-[#0f2438] overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={undefined}
      >
        <div className="absolute inset-0"
          aria-hidden="true"
        />
      </div>

      <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#EAC77F] to-transparent" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 py-14 md:py-16"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 md:gap-8">

          <motion.div variants={itemVariants} className="flex flex-col gap-4 md:max-w-xs">
            <a
              href="/"
              className="inline-block text-2xl font-bold tracking-widest text-white font-serif leading-tight"
              aria-label="Sanjay Arts home"
            >
              <span className="text-[#EAC77F]">Sanjay</span>
              <span className="text-white"> Arts</span>
            </a>
            <p className="text-sm text-white/50 font-inter leading-relaxed tracking-wide">
              Photo Lab · Event Management · Wedding Planner
            </p>
            <div className="flex flex-col gap-2 mt-1">
              <div className="flex items-center gap-2 text-white/40 text-xs font-inter">
                <MapPinIcon size={13} className="text-[#EAC77F] shrink-0" />
                <span>Tharangambadi, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-xs font-inter">
                <PhoneIcon size={13} className="text-[#EAC77F] shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-xs font-inter">
                <MailIcon size={13} className="text-[#EAC77F] shrink-0" />
                <span>hello@sanjayarts.in</span>
              </div>
            </div>
          </motion.div>

          <motion.nav
            variants={itemVariants}
            aria-label="Footer navigation"
            className="flex flex-col gap-3"
          >
            <p className="text-[10px] font-inter font-semibold uppercase tracking-[0.18em] text-[#EAC77F] mb-1">
              Navigate
            </p>
            {NAV_LINKS.map((link) => (
              <motion.a
                key={link.label}
                href={link?.href}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="text-sm font-inter text-white/60 hover:text-[#EAC77F] transition-colors duration-200 tracking-wide w-fit"
              >
                {link?.label}
              </motion.a>
            ))}
          </motion.nav>

          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <p className="text-[10px] font-inter font-semibold uppercase tracking-[0.18em] text-[#EAC77F]">
              Follow Us
            </p>
            <div className="flex items-center gap-4">
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                whileHover={{ scale: 1.15, color: '#EAC77F' }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="text-white/50 hover:text-[#EAC77F] transition-colors duration-200"
              >
                <InstagramIcon size={20} />
              </motion.a>
              <motion.a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                whileHover={{ scale: 1.15, color: '#EAC77F' }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="text-white/50 hover:text-[#EAC77F] transition-colors duration-200"
              >
                <FacebookIcon size={20} />
              </motion.a>
            </div>
            <p className="text-[11px] font-inter text-white/30 leading-relaxed max-w-[200px] mt-1">
              Capturing coastal heritage, one frame at a time.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="mt-12 md:mt-14 border-t border-white/10 pt-7 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
        >
          <p className="text-xs font-serif text-white/35 tracking-wide">
            &copy; {currentYear} Sanjay Arts. All rights reserved.
          </p>
          <p className="text-[11px] font-inter text-white/20 tracking-widest uppercase">
            Tharangambadi · Est. 2005
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}