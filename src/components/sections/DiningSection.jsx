import { motion } from 'framer-motion';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';
import { fadeUp, CurtainImage } from '../ui/MotionPrimitives';

export default function DiningSection({ onOpenMenu, scrollToSection }) {
  return (
    <section className="py-20 md:py-32 bg-[#1A2F26] text-[#F9F7F2]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="lg:col-span-5 space-y-6"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#B89B5E] font-medium block">
              {PROPERTY_CONFIG.dining.eyebrow}
            </span>

            <h2 className="font-editorial text-3xl sm:text-5xl text-[#F9F7F2] leading-[1.12]">
              {PROPERTY_CONFIG.dining.headline}
            </h2>

            <p className="text-sm sm:text-base text-[#F9F7F2]/80 font-light leading-relaxed">
              {PROPERTY_CONFIG.dining.description}
            </p>

            <blockquote className="border-l-2 border-[#B89B5E] pl-5 py-1 my-6">
              <p className="font-editorial italic text-lg text-[#F9F7F2]/95 leading-relaxed">
                {PROPERTY_CONFIG.dining.chefQuote}
              </p>
              <footer className="text-xs uppercase tracking-[0.18em] text-[#B89B5E] mt-2.5">
                — {PROPERTY_CONFIG.dining.chefName}
              </footer>
            </blockquote>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenMenu}
                className="px-7 py-3.5 bg-[#F9F7F2] text-[#1A2F26] hover:bg-[#EFECE4] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                View Sample Tasting Menu
              </button>
              <button
                onClick={() => scrollToSection('booking-inquiry')}
                className="px-6 py-3.5 border border-[#F9F7F2]/40 text-[#F9F7F2] hover:bg-white/10 text-xs uppercase tracking-[0.2em] transition-colors"
              >
                Private Cove Dining Inquiry
              </button>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            custom={0.15}
            variants={fadeUp}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
          >
            <div className="sm:col-span-7">
              <CurtainImage
                src={PROPERTY_CONFIG.dining.primaryImage}
                alt="Artisanal coastal plating at Saffron & Salt"
                imgClassName="w-full h-[400px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="sm:col-span-5">
              <CurtainImage
                src={PROPERTY_CONFIG.dining.secondaryImage}
                alt="Candlelit beachfront dining setup under the stars"
                imgClassName="w-full h-[300px] sm:h-[380px] object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}