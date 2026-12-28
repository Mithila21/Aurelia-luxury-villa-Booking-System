import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

export default function OpeningIntro({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      onComplete();
    }, prefersReducedMotion ? 100 : 2800);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      key="opening-intro"
      initial={{ opacity: 1 }}
      exit={{
        y: '-100%',
        transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] },
      }}
      onClick={onComplete}
      className="fixed inset-0 z-[100] bg-[#14221C] text-[#F9F7F2] flex flex-col items-center justify-center cursor-pointer select-none px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,155,94,0.12)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="w-16 h-16 sm:w-20 sm:h-20 border border-[#B89B5E] flex items-center justify-center mb-7"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="font-editorial text-3xl sm:text-4xl text-[#F9F7F2]"
          >
            {PROPERTY_CONFIG.brand.monogram}
          </motion.span>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-3xl sm:text-5xl tracking-[0.28em] text-[#F9F7F2] pl-[0.28em]"
          >
            {PROPERTY_CONFIG.brand.name}
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="text-[10px] sm:text-xs tracking-[0.38em] uppercase text-[#B89B5E] mt-2.5 pl-[0.38em]"
        >
          {PROPERTY_CONFIG.brand.subName}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="font-editorial italic text-sm sm:text-base text-[#F9F7F2]/80 mt-6 max-w-md"
        >
          {PROPERTY_CONFIG.brand.tagline}
        </motion.p>

        <div className="w-40 sm:w-52 h-[1px] bg-white/15 mt-9 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-full bg-[#B89B5E]"
          />
        </div>
      </div>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        onClick={(e) => {
          e.stopPropagation();
          onComplete();
        }}
        className="absolute bottom-10 text-[10px] uppercase tracking-[0.28em] text-[#F9F7F2]/60 hover:text-[#B89B5E] border-b border-transparent hover:border-[#B89B5E] pb-1 transition-colors"
      >
        Click anywhere to enter
      </motion.button>
    </motion.div>
  );
}