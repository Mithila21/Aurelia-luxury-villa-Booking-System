import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock, ArrowUpRight } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';
import { MaskedHeading } from '../ui/MotionPrimitives';

export default function ExperiencesSection({ scrollToSection }) {
  const [activeExpIndex, setActiveExpIndex] = useState(0);
  const activeExp = PROPERTY_CONFIG.experiences[activeExpIndex];

  return (
    <section id="experiences" className="py-20 md:py-32 max-w-7xl mx-auto px-6 md:px-10">
      <div className="max-w-2xl mb-14">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#B89B5E] font-medium block mb-3">
          CURATED SANCTUARY EXPERIENCES
        </span>
        <MaskedHeading className="font-editorial text-3xl sm:text-5xl text-[#1C1B19] leading-tight">
          Rhythms of Sea, Jungle & Ancient Wellness
        </MaskedHeading>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between border-t border-[#E4DFD3]">
          {PROPERTY_CONFIG.experiences.map((exp, index) => {
            const isActive = index === activeExpIndex;
            return (
              <button
                key={exp.id}
                onClick={() => setActiveExpIndex(index)}
                className={`text-left py-6 px-5 border-b border-[#E4DFD3] transition-all duration-300 flex items-start justify-between gap-4 ${
                  isActive ? 'bg-[#EFECE4]' : 'hover:bg-[#EFECE4]/40'
                }`}
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#B89B5E] font-medium block mb-1.5">
                    0{index + 1} • {exp.tag}
                  </span>
                  <h3
                    className={`font-editorial text-xl sm:text-2xl transition-colors ${
                      isActive ? 'text-[#1A2F26]' : 'text-[#1C1B19]/75'
                    }`}
                  >
                    {exp.title}
                  </h3>
                </div>
                <ArrowRight
                  className={`w-4 h-4 mt-2 shrink-0 transition-transform duration-300 ${
                    isActive ? 'text-[#1A2F26] translate-x-1' : 'text-[#5C5A54]/50'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-[#EFECE4] border border-[#E4DFD3] overflow-hidden flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeExp.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col h-full"
            >
              <div className="relative h-72 sm:h-96 overflow-hidden">
                <img
                  src={activeExp.image}
                  alt={activeExp.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#1A2F26]/90 text-[#F9F7F2] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-[#B89B5E]" />
                  <span>{activeExp.duration}</span>
                </div>
              </div>

              <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <p className="font-editorial italic text-xl text-[#1C1B19] mb-3">
                    {activeExp.subtitle}
                  </p>
                  <p className="text-sm text-[#5C5A54] leading-relaxed">{activeExp.description}</p>
                </div>

                <div className="pt-4 border-t border-[#D8D1C2] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {activeExp.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] px-3 py-1 bg-[#F9F7F2] text-[#1A2F26] border border-[#E4DFD3]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => scrollToSection('booking-inquiry')}
                    className="text-xs uppercase tracking-[0.2em] font-medium text-[#1A2F26] hover:text-[#B89B5E] inline-flex items-center gap-1.5"
                  >
                    <span>Arrange with Concierge</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}