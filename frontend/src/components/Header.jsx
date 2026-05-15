import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/#contact' },
];

const MenuIcon = Icons['Menu'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];
const CameraIcon = Icons['Camera'] || Icons['HelpCircle'];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setActiveLink(href);
    setMobileOpen(false);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: -24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: { duration: 0.3, ease: 'easeOut' },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.25, ease: 'easeIn' },
    },
  };

  const linkItemVariants = {
    hidden: { opacity: 0, x: -12 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.06, duration: 0.3, ease: 'easeOut' },
    }),
  };

  return (
    <motion.header
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-white/80 backdrop-blur-sm shadow-sm'
      }`}
    >
      <div
        className="w-full border-b-2"
        style={{ borderColor: '#EAC77F' }}
      >
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">

            <motion.a
              href="/"
              onClick={() => handleNavClick('/')}
              className="flex items-center gap-2.5 group select-none"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="flex items-center justify-center w-8 h-8 rounded-lg"
                style={{ backgroundColor: '#173A5E' }}
              >
                <CameraIcon size={16} color="#EAC77F" strokeWidth={1.8} />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="font-serif text-xl md:text-2xl font-bold tracking-tight"
                  style={{ color: '#173A5E', fontFamily: '"DM Serif Display", serif' }}
                >
                  Sanjay Arts
                </span>
                <span
                  className="text-xs tracking-widest uppercase font-medium hidden sm:block"
                  style={{ color: '#EAC77F', fontFamily: 'Inter, sans-serif', letterSpacing: '0.18em' }}
                >
                  Collective
                </span>
              </div>
            </motion.a>

            <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary navigation">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative text-xs lg:text-sm font-bold uppercase tracking-widest transition-colors duration-200 pb-0.5 ${
                    activeLink === link.href
                      ? 'text-[#173A5E]'
                      : 'text-[#173A5E]/70 hover:text-[#173A5E]'
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.12em' }}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.35, ease: 'easeOut' }}
                  whileHover="hover"
                  aria-current={activeLink === link.href ? 'page' : undefined}
                >
                  {link.label}
                  <motion.span
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full"
                    style={{ backgroundColor: '#EAC77F' }}
                    initial={{ scaleX: activeLink === link.href ? 1 : 0 }}
                    animate={{ scaleX: activeLink === link.href ? 1 : 0 }}
                    variants={{
                      hover: { scaleX: 1 },
                    }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    style={{ backgroundColor: '#EAC77F', transformOrigin: 'left' }}
                  />
                </motion.a>
              ))}
            </nav>

            <motion.button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-colors duration-200"
              style={{ color: '#173A5E' }}
              onClick={() => setMobileOpen((prev) => !prev)}
              whileTap={{ scale: 0.92 }}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.2 }}
                  >
                    <XIcon size={22} strokeWidth={2} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ opacity: 0, rotate: 45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -45 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MenuIcon size={22} strokeWidth={2} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav"
              key="mobile-menu"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="md:hidden overflow-hidden bg-white/98 backdrop-blur-md border-t border-[#EAC77F]/30"
              aria-label="Mobile navigation"
            >
              <ul className="flex flex-col px-6 py-4 gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.label}
                    custom={i}
                    variants={linkItemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <a
                      href={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className={`flex items-center w-full py-3 px-4 rounded-lg text-sm font-bold uppercase tracking-widest transition-colors duration-200 ${
                        activeLink === link.href
                          ? 'bg-[#173A5E]/5 text-[#173A5E]'
                          : 'text-[#173A5E]/70 hover:text-[#173A5E] hover:bg-[#EAC77F]/10'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.12em' }}
                      aria-current={activeLink === link.href ? 'page' : undefined}
                    >
                      {activeLink === link.href && (
                        <span
                          className="w-1.5 h-1.5 rounded-full mr-3 flex-shrink-0"
                          style={{ backgroundColor: '#EAC77F' }}
                        />
                      )}
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div
                className="mx-6 mb-4 h-px"
                style={{ backgroundColor: '#EAC77F', opacity: 0.3 }}
              />
              <p
                className="px-6 pb-5 text-xs text-center"
                style={{ color: '#173A5E', opacity: 0.45, fontFamily: 'Inter, sans-serif', letterSpacing: '0.08em' }}
              >
                Photo Lab · Events · Weddings · Tharangambadi
              </p>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}