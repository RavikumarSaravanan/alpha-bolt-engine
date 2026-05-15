import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';
import coastalImg from '../assets/coastal_india_heritage_architecture.jpg';

const MapPin = Icons['MapPin'] || Icons['HelpCircle'];
const Camera = Icons['Camera'] || Icons['HelpCircle'];
const Heart = Icons['Heart'] || Icons['HelpCircle'];
const Star = Icons['Star'] || Icons['HelpCircle'];

const highlights = [
  { icon: 'Camera', label: 'Photo Lab', desc: 'Professional printing & studio portraits' },
  { icon: 'Heart', label: 'Weddings', desc: 'Timeless ceremonies, beautifully planned' },
  { icon: 'Star', label: 'Events', desc: 'Celebrations crafted with precision' },
  { icon: 'MapPin', label: 'Tharangambadi', desc: 'Rooted in coastal Tamil Nadu heritage' },
];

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

const fadeUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.75, ease: 'easeOut' },
  },
};

function CoastalWaveSVG() {
  return (
    <svg
      viewBox="0 0 120 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute right-0 top-0 h-full w-24 opacity-10 pointer-events-none"
      aria-hidden="true"
    >
      <path
        d="M60 0 Q90 50 60 100 Q30 150 60 200 Q90 250 60 300 Q30 350 60 400"
        stroke="#EAC77F"
        strokeWidth="2"
        strokeDasharray="8 6"
        fill="none"
      />
      <path
        d="M80 0 Q110 60 80 120 Q50 180 80 240 Q110 300 80 360 Q50 390 80 400"
        stroke="#173A5E"
        strokeWidth="1.5"
        strokeDasharray="4 8"
        fill="none"
      />
      <circle cx="60" cy="80" r="4" fill="#EAC77F" opacity="0.6" />
      <circle cx="60" cy="200" r="3" fill="#EAC77F" opacity="0.5" />
      <circle cx="60" cy="320" r="4" fill="#EAC77F" opacity="0.6" />
      <path
        d="M20 180 Q40 170 60 180 Q80 190 100 180"
        stroke="#EAC77F"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M15 220 Q35 210 55 220 Q75 230 95 220"
        stroke="#EAC77F"
        strokeWidth="1"
        fill="none"
        opacity="0.3"
      />
    </svg>
  );
}

function HighlightCard({ icon, label, desc, index }) {
  const IconComp = Icons[icon] || Icons['HelpCircle'];
  return (
    <motion.div
      variants={fadeUpVariants}
      whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }}
      className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#EAC77F]/20 shadow-sm hover:shadow-md hover:border-[#EAC77F]/50 transition-all duration-300 cursor-default"
      aria-label={label}
    >
      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-[#173A5E]/8 flex items-center justify-center">
        <IconComp size={18} className="text-[#EAC77F]" strokeWidth={1.8} />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#173A5E] font-inter leading-tight">{label}</p>
        <p className="text-xs text-[#173A5E]/60 font-inter mt-0.5 leading-snug">{desc}</p>
      </div>
    </motion.div>
  );
}

function AboutSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-white overflow-hidden"
      aria-label="About Sanjay Arts"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{}}
      >
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#173A5E]/4 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-[#EAC77F]/8 translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="relative max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          <div className="flex flex-col gap-7">
            <motion.div variants={fadeUpVariants} className="flex flex-col gap-2">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#EAC77F] font-inter">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-normal text-[#173A5E] leading-tight" style={{fontFamily: '"DM Serif Display", serif'}}>
                Where Art Meets
                <br />
                <em className="not-italic text-[#173A5E]/80">Coastal Heritage</em>
              </h2>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="flex items-center gap-4" aria-hidden="true">
              <div className="h-px w-12 bg-[#EAC77F]" />
              <div className="h-px flex-1 bg-[#EAC77F]/25" />
            </motion.div>

            <motion.p
              variants={fadeUpVariants}
              className="text-base md:text-lg text-[#173A5E]/70 font-inter leading-relaxed"
            >
              Sanjay Arts was born on the sun-soaked shores of Tharangambadi — a town where centuries of
              Danish and Tamil heritage converge. We blend the quiet elegance of this coastal village with
              a modern eye for storytelling through photography, events, and celebrations.
            </motion.p>

            <motion.p
              variants={fadeUpVariants}
              className="text-base text-[#173A5E]/60 font-inter leading-relaxed"
            >
              From intimate wedding ceremonies to grand stage events, our team brings artistry and
              precision to every frame and every moment. Our photo lab offers professional printing
              and portrait services trusted by families across the Cauvery delta region.
            </motion.p>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2"
            >
              {highlights.map((item, i) => (
                <HighlightCard
                  key={item?.label}
                  icon={item?.icon}
                  label={item?.label}
                  desc={item?.desc}
                  index={i}
                />
              ))}
            </motion.div>

            <motion.div variants={fadeUpVariants} className="flex items-center gap-5 pt-2">
              <motion.a
                href="/#contact"
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#173A5E] text-white text-sm font-semibold font-inter rounded-lg shadow-md hover:bg-[#1e4a7a] transition-colors duration-200"
                aria-label="Get in touch with Sanjay Arts"
              >
                Get in Touch
              </motion.a>
              <motion.a
                href="/#services"
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EAC77F] font-inter hover:text-[#d4a85a] transition-colors duration-200"
                aria-label="Explore our services"
              >
                Our Services
                <span aria-hidden="true">
                  {(() => { const ArrowRight = Icons['ArrowRight'] || Icons['HelpCircle']; return <ArrowRight size={15} strokeWidth={2} />; })()}
                </span>
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            variants={imageVariants}
            className="relative flex flex-col gap-4 lg:pl-4"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg group">
              <img
                src={coastalImg}
                alt="Coastal heritage architecture of Tharangambadi"
                className="w-full h-80 md:h-96 lg:h-[480px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/800x600/173A5E/EAC77F?text=Sanjay+Arts';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#173A5E]/50 via-transparent to-transparent" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2">
                  <div className="h-px w-8 bg-[#EAC77F]" aria-hidden="true" />
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#EAC77F] font-inter">
                    Tharangambadi, Tamil Nadu
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <motion.div
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                className="flex-1 bg-[#173A5E] rounded-xl p-5 text-white"
              >
                <p className="text-3xl font-normal leading-none" style={{fontFamily: '"DM Serif Display", serif'}}>15+</p>
                <p className="text-xs text-white/70 font-inter mt-1">Years of Excellence</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                className="flex-1 bg-[#EAC77F]/12 border border-[#EAC77F]/30 rounded-xl p-5"
              >
                <p className="text-3xl font-normal text-[#173A5E] leading-none" style={{fontFamily: '"DM Serif Display", serif'}}>500+</p>
                <p className="text-xs text-[#173A5E]/60 font-inter mt-1">Events Captured</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                className="flex-1 bg-[#173A5E]/6 border border-[#173A5E]/10 rounded-xl p-5"
              >
                <p className="text-3xl font-normal text-[#173A5E] leading-none" style={{fontFamily: '"DM Serif Display", serif'}}>∞</p>
                <p className="text-xs text-[#173A5E]/60 font-inter mt-1">Memories Made</p>
              </motion.div>
            </div>

            <CoastalWaveSVG />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
