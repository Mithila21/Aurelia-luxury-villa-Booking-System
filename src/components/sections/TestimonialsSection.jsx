import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

export default function TestimonialsSection() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const current = PROPERTY_CONFIG.testimonials[testimonialIndex];

  return (
    <section className="py-20 md:py-28 bg-[#EFECE4] border-y border-[#E4DFD3]">
      <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#F9F7F2] border border-[#D8D1C2] text-[10px] uppercase tracking-[0.22em] text-[#5C5A54] mb-8">
          <Sparkles className="w-3 h-3 text-[#B89B5E]" />
          <span>Sample Guest Impressions (Demo Content)</span>
        </div>

        <div className="min-h-[220px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45 }}
              className="space-y-6"
            >
              <blockquote className="font-editorial italic text-2xl sm:text-3xl md:text-4xl text-[#1C1B19] leading-relaxed">
                {current.quote}
              </blockquote>

              <div>
                <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#1A2F26]">
                  {current.guest}
                </p>
                <p className="text-xs text-[#5C5A54] mt-1">
                  {current.origin} • {current.stayDetail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={() =>
              setTestimonialIndex(
                (prev) =>
                  (prev - 1 + PROPERTY_CONFIG.testimonials.length) %
                  PROPERTY_CONFIG.testimonials.length
              )
            }
            className="p-3 border border-[#D8D1C2] bg-[#F9F7F2] text-[#1C1B19] hover:border-[#1A2F26] transition-colors"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-2">
            {PROPERTY_CONFIG.testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setTestimonialIndex(i)}
                className={`h-1.5 transition-all duration-300 ${
                  i === testimonialIndex ? 'w-8 bg-[#1A2F26]' : 'w-2 bg-[#C8C0B0]'
                }`}
                aria-label={`Select testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() =>
              setTestimonialIndex((prev) => (prev + 1) % PROPERTY_CONFIG.testimonials.length)
            }
            className="p-3 border border-[#D8D1C2] bg-[#F9F7F2] text-[#1C1B19] hover:border-[#1A2F26] transition-colors"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}