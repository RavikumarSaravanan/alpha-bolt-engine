import { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const SERVICES = [
  {
    id: 'photo-lab',
    iconName: 'Camera',
    heading: 'Photo Lab & Printing',
    description:
      'Professional darkroom and digital printing services. Archival-quality prints, passport photos, enlargements, and same-day processing — crafted with precision in Tharangambadi.',
  },
  {
    id: 'wedding',
    iconName: 'Flower2',
    heading: 'Wedding Planning',
    description:
      'End-to-end wedding curation from intimate beachside ceremonies to grand mandap celebrations. Floral, decor, vendor coordination, and timeline management.',
  },
  {
    id: 'events',
    iconName: 'Presentation',
    heading: 'Event Management',
    description:
      'Corporate galas, cultural festivals, birthday milestones, and community events — staged with precision, delivered with elegance on the Coromandel Coast.',
  },
  {
    id: 'creative',
    iconName: 'Palette',
    heading: 'Creative Direction',
    description:
      'Brand identity, art installations, and bespoke visual storytelling. Our creative team blends coastal heritage with contemporary aesthetics for every project.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.52,
      ease: 'easeOut',
    },
  },
};

function ServiceCard({ service }) {
  const [hovered, setHovered] = useState(false);

  const IconComponent = Icons[service?.iconName] || Icons['HelpCircle'];

  return (
    <motion.div
      variants={cardVariants}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={hovered ? 'active' : 'idle'}
      whileHover={{ scale: 1.025 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={[
        'relative flex flex-col gap-5 rounded-xl p-8 cursor-default select-none',
        'border border-transparent shadow-sm',
        'transition-colors duration-150',
        hovered
          ? 'bg-[#173A5E] border-[#EAC77F] shadow-md'
          : 'bg-white border-[#e8e0d0] hover:border-[#EAC77F]',
      ].join(' ')}
      role="article"
      aria-label={service?.heading}
    >
      <motion.div
        animate={{
          color: hovered ? '#EAC77F' : '#173A5E',
        }}
        transition={{ duration: 0.15 }}
        className="w-11 h-11 flex items-center justify-center rounded-lg"
        style={{}}
      >
        <IconComponent
          size={28}
          strokeWidth={1.5}
          color={hovered ? '#EAC77F' : '#173A5E'}
        />
      </motion.div>

      <div className="flex flex-col gap-2">
        <motion.h3
          animate={{ color: hovered ? '#EAC77F' : '#173A5E' }}
          transition={{ duration: 0.15 }}
          className="font-['DM_Serif_Display',serif] text-xl font-normal leading-snug tracking-tight"
        >
          {service?.heading}
        </motion.h3>

        <motion.p
          animate={{ color: hovered ? '#c8d8e8' : '#4a5568' }}
          transition={{ duration: 0.15 }}
          className="font-['Inter',sans-serif] text-sm leading-relaxed"
        >
          {service?.description}
        </motion.p>
      </div>

      <motion.div
        className="mt-auto pt-2"
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
        transition={{ duration: 0.18 }}
      >
        <span className="inline-flex items-center gap-1.5 text-[#EAC77F] text-xs font-medium font-['Inter',sans-serif] tracking-wide uppercase">
          Explore
          {(() => {
            const Arrow = Icons['ArrowRight'] || Icons['HelpCircle'];
            return <Arrow size={13} strokeWidth={2} />;
          })()}
        </span>
      </motion.div>

      <motion.div
        className="absolute inset-x-8 bottom-0 h-px bg-[#EAC77F] origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      />
    </motion.div>
  );
}

function ServicesGrid() {
  return (
    <section
      id="services"
      className="relative w-full py-20 md:py-28 overflow-hidden"
      aria-labelledby="services-heading"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5f0e8] via-white to-[#eef3f8]" />
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #EAC77F55, transparent)' }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #EAC77F55, transparent)' }}
        />
      </div>

      <div className="relative max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center mb-14 md:mb-16"
        >
          <span className="inline-block text-[#EAC77F] text-xs font-semibold tracking-[0.2em] uppercase font-['Inter',sans-serif] mb-3">
            What We Offer
          </span>

          <h2
            id="services-heading"
            className="font-['DM_Serif_Display',serif] text-4xl md:text-5xl font-normal text-[#173A5E] leading-tight mb-4"
          >
            Our Core Services
          </h2>

          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-[#EAC77F] opacity-70" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#EAC77F]" />
            <div className="h-px w-12 bg-[#EAC77F] opacity-70" />
          </div>

          <p className="font-['Inter',sans-serif] text-base text-[#556070] max-w-xl mx-auto leading-relaxed">
            From the lens to the celebration — Sanjay Arts brings artistry,
            precision, and coastal warmth to every moment we capture and create.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service?.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesGrid;
