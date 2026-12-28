import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';
import { fadeUp, MaskedHeading } from '../ui/MotionPrimitives';

export default function OffersSection({ onEnquireVilla }) {
  return (
    <section id="offers" className="py-20 md:py-28 bg-[#EFECE4]/60 border-t border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#B89B5E] font-medium block mb-3">
              DIRECT BOOKING PRIVILEGES
            </span>
            <MaskedHeading className="font-editorial text-3xl sm:text-5xl text-[#1C1B19] leading-tight">
              Curated Seasonal Retreats
            </MaskedHeading>
          </div>
          <p className="text-sm text-[#5C5A54] max-w-md leading-relaxed">
            Reserved exclusively for direct inquiries—combining preferred villa tariffs with bespoke
            dining, wellness, and private transfers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROPERTY_CONFIG.offers.map((offer, idx) => (
            <motion.article
              key={offer.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              custom={idx * 0.12}
              variants={fadeUp}
              className="bg-[#F9F7F2] border border-[#E4DFD3] flex flex-col justify-between group overflow-hidden shadow-[0_12px_35px_rgba(26,47,38,0.04)]"
            >
              <div>
                <div className="relative h-60 overflow-hidden bg-[#E4DFD3]">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-[#1A2F26]/90 text-[#F9F7F2] px-3 py-1 text-[10px] uppercase tracking-[0.22em]">
                    {offer.badge}
                  </span>
                </div>

                <div className="p-7 space-y-4">
                  <h3 className="font-editorial text-2xl text-[#1C1B19]">{offer.title}</h3>
                  <p className="text-xs sm:text-sm text-[#5C5A54] leading-relaxed">
                    {offer.subtitle}
                  </p>

                  <ul className="space-y-2 pt-3 border-t border-[#E4DFD3] text-xs text-[#1C1B19]/85">
                    {offer.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#B89B5E] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 pb-7 pt-4 border-t border-[#E4DFD3]/70 flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium text-[#5C5A54]">{offer.priceNote}</span>
                <button
                  onClick={() => onEnquireVilla(offer.villaPreset, offer.title)}
                  className="shrink-0 px-4 py-2.5 bg-[#1A2F26] text-[#F9F7F2] hover:bg-[#13221B] text-[10px] uppercase tracking-[0.2em] font-medium transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}