import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import beachSunset from '../assets/beach_sunset_golden_light_tamil_nadu.jpg';
import coastalHeritage from '../assets/coastal_india_heritage_architecture.jpg';
import eventStage from '../assets/event_management_celebration_stage.jpg';
import portraitStudio from '../assets/photography_studio_portrait_lighting.jpg';
import photoLab from '../assets/professional_photo_lab_printing.jpg';
import weddingFlowers from '../assets/wedding_ceremony_decoration_flowers.jpg';
import weddingMandap from '../assets/wedding_stage_decoration_mandap.jpg';

const ZoomIn = Icons['ZoomIn'] || Icons['HelpCircle'];
const X = Icons['X'] || Icons['HelpCircle'];
const ChevronLeft = Icons['ChevronLeft'] || Icons['HelpCircle'];
const ChevronRight = Icons['ChevronRight'] || Icons['HelpCircle'];

const galleryItems = [
  {
    id: 1,
    src: beachSunset,
    label: 'Golden Hour — Tharangambadi Coast',
    category: 'Photography',
    tall: true,
  },
  {
    id: 2,
    src: coastalHeritage,
    label: 'Heritage Architecture',
    category: 'Documentary',
    tall: false,
  },
  {
    id: 3,
    src: weddingMandap,
    label: 'Wedding Mandap — Grand Decor',
    category: 'Wedding',
    tall: false,
  },
  {
    id: 4,
    src: portraitStudio,
    label: 'Studio Portrait Session',
    category: 'Portrait',
    tall: true,
  },
  {
    id: 5,
    src: weddingFlowers,
    label: 'Floral Ceremony Arrangements',
    category: 'Wedding',
    tall: false,
  },
  {
    id: 6,
    src: eventStage,
    label: 'Event Stage — Celebration Night',
    category: 'Events',
    tall: false,
  },
  {
    id: 7,
    src: photoLab,
    label: 'Photo Lab — Fine Art Printing',
    category: 'Lab',
    tall: true,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

function GalleryMasonry() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [fallbacks, setFallbacks] = useState({});

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + galleryItems.length) % galleryItems.length : null
    );

  const goNext = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % galleryItems.length : null
    );

  const handleImgError = (id) =>
    setFallbacks((prev) => ({ ...prev, [id]: true }));

  const activeSrc = (item) =>
    fallbacks[item?.id]
      ? `https://placehold.co/800x600/173A5E/EAC77F?text=Sanjay+Arts`
      : item?.src;

  return (
    <section
      id="gallery"
      className="relative w-full bg-white overflow-hidden py-24 px-6 md:px-12 lg:px-20"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={undefined}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grain" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1" fill="#173A5E" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grain)" />
        </svg>
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <span className="block text-xs font-inter font-semibold uppercase tracking-[0.25em] text-[#EAC77F] mb-4">
            Our Portfolio
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-[#173A5E] leading-tight mb-5">
            Moments Captured,
            <br />
            <em className="not-italic text-[#EAC77F]">Stories Told</em>
          </h2>
          <div className="mx-auto w-16 h-px bg-[#EAC77F] mt-2 mb-5" />
          <p className="font-inter text-base text-[#173A5E]/60 max-w-xl mx-auto leading-relaxed">
            From the sun-drenched shores of Tharangambadi to intimate celebrations — every frame is
            a testament to artistry, heritage, and heart.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-0"
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={item?.id}
              variants={itemVariants}
              className="break-inside-avoid mb-4 group relative overflow-hidden rounded-xl shadow-sm cursor-pointer"
              whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(23,58,94,0.18)' }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              onClick={() => openLightbox(index)}
            >
              <div className={`relative w-full overflow-hidden rounded-xl ${item?.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
                <img
                  src={activeSrc(item)}
                  alt="Sanjay Arts Portfolio"
                  onError={() => handleImgError(item?.id)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-[#173A5E]/80 via-[#173A5E]/30 to-transparent flex flex-col justify-end p-5"
                >
                  <span className="font-inter text-xs font-semibold uppercase tracking-widest text-[#EAC77F] mb-1">
                    {item?.category}
                  </span>
                  <span className="font-serif text-white text-lg leading-snug mb-3">
                    {item?.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-white/80 font-inter text-xs font-medium">
                    <ZoomIn size={13} />
                    View Larger
                  </span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c2135]/95 backdrop-blur-sm px-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={activeSrc(galleryItems[lightboxIndex])}
                  alt="Sanjay Arts Portfolio"
                  onError={() => handleImgError(galleryItems[lightboxIndex]?.id)}
                  className="w-full max-h-[80vh] object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#173A5E]/90 to-transparent p-6">
                  <span className="block font-inter text-xs font-semibold uppercase tracking-widest text-[#EAC77F] mb-1">
                    {galleryItems[lightboxIndex]?.category}
                  </span>
                  <span className="block font-serif text-white text-xl">
                    {galleryItems[lightboxIndex]?.label}
                  </span>
                </div>
              </div>

              <button
                aria-label="Close lightbox"
                onClick={closeLightbox}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-[#EAC77F] flex items-center justify-center shadow-md hover:bg-white transition-colors duration-200"
              >
                <X size={18} className="text-[#173A5E]" />
              </button>

              <button
                aria-label="Previous image"
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-[#EAC77F]/80 transition-colors duration-200"
              >
                <ChevronLeft size={20} className="text-white" />
              </button>

              <button
                aria-label="Next image"
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-[#EAC77F]/80 transition-colors duration-200"
              >
                <ChevronRight size={20} className="text-white" />
              </button>

              <div className="flex justify-center gap-2 mt-5">
                {galleryItems.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to image ${i + 1}`}
                    onClick={() => setLightboxIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      i === lightboxIndex
                        ? 'bg-[#EAC77F] w-5'
                        : 'bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default GalleryMasonry;
