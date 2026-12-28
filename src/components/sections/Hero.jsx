import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

export default function Hero({ scrollToSection }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen min-h-[680px] max-h-[1080px] w-full flex items-center justify-center overflow-hidden bg-[#14221C]"
    >
      <motion.div style={{ scale: heroImageScale }} className="absolute inset-0 w-full h-full">
        <img
          src={PROPERTY_CONFIG.hero.image}
          alt={PROPERTY_CONFIG.hero.imageAlt}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/65" />
        <div className="absolute inset-0 bg-[#1A2F26]/20 mix-blend-multiply" />
      </motion.div>

      <motion.div
        style={{ y: heroTextY }}
        className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 text-center text-[#F9F7F2] mt-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="text-[11px] md:text-xs uppercase tracking-[0.34em] text-[#E4DFD3] mb-6"
        >
          {PROPERTY_CONFIG.hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-normal leading-[1.06] tracking-[-0.015em] text-[#F9F7F2] mb-7"
        >
          {PROPERTY_CONFIG.hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.5 }}
          className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#F9F7F2]/85 font-light leading-relaxed mb-10"
        >
          {PROPERTY_CONFIG.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.68 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
        >
          <button
            onClick={() => scrollToSection('rooms')}
            className="w-full sm:w-auto px-9 py-4 bg-[#F9F7F2] text-[#1A2F26] hover:bg-[#EFECE4] text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <span>Explore Our Stay</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => scrollToSection('booking-inquiry')}
            className="w-full sm:w-auto px-9 py-4 border border-[#F9F7F2]/75 bg-black/20 backdrop-blur-xs text-[#F9F7F2] hover:bg-[#F9F7F2]/15 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300"
          >
            Book Your Stay
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => scrollToSection('booking-inquiry')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#F9F7F2]/75 hover:text-white transition-colors"
        aria-label="Scroll to Booking Inquiry"
      >
        <span className="text-[9px] uppercase tracking-[0.32em]">Discover</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="w-[1px] h-8 bg-gradient-to-b from-[#F9F7F2] to-transparent"
        />
      </motion.button>
    </section>
  );
}