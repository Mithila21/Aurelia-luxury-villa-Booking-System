import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';
import { fadeUp, CurtainImage, MaskedHeading } from '../ui/MotionPrimitives';

export default function AboutSection({ onOpenStory }) {
  return (
    <section id="about" className="py-16 md:py-28 max-w-7xl mx-auto px-6 md:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="lg:col-span-6 relative"
        >
          <CurtainImage
            src={PROPERTY_CONFIG.about.primaryImage}
            alt="Aurelia Sanctuary architectural pavilion surrounded by tropical palms"
            className="bg-[#E4DFD3]"
            imgClassName="w-full h-[460px] sm:h-[560px] object-cover hover:scale-105 transition-transform duration-1000"
          />

          <div className="hidden sm:block w-56 md:w-64 bg-[#F9F7F2] p-3 border border-[#E4DFD3] shadow-xl -mt-28 ml-auto mr-6 relative z-10">
            <img
              src={PROPERTY_CONFIG.about.secondaryImage}
              alt="Twilight reflections over the coastal sanctuary"
              className="w-full h-44 object-cover"
            />
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mt-2.5 text-center">
              {PROPERTY_CONFIG.brand.coordinates}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          custom={0.15}
          variants={fadeUp}
          className="lg:col-span-6 space-y-6"
        >
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#B89B5E] font-medium block">
            {PROPERTY_CONFIG.about.eyebrow}
          </span>

          <MaskedHeading className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C1B19] leading-[1.14]">
            {PROPERTY_CONFIG.about.headline}
          </MaskedHeading>

          <p className="text-base text-[#1C1B19]/85 leading-relaxed font-light">
            {PROPERTY_CONFIG.about.lead}
          </p>

          <p className="text-sm sm:text-base text-[#5C5A54] leading-relaxed font-light">
            {PROPERTY_CONFIG.about.secondary}
          </p>

          <div className="pt-6 border-t border-[#E4DFD3] grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PROPERTY_CONFIG.about.pillars.map((pillar) => (
              <div key={pillar.number} className="space-y-2">
                <span className="font-editorial italic text-lg text-[#B89B5E]">
                  {pillar.number}.
                </span>
                <h3 className="font-editorial text-lg text-[#1C1B19]">{pillar.title}</h3>
                <p className="text-xs text-[#5C5A54] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button
              onClick={onOpenStory}
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] font-medium text-[#1A2F26] border-b border-[#1A2F26] pb-1.5 hover:text-[#B89B5E] hover:border-[#B89B5E] transition-colors group"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}