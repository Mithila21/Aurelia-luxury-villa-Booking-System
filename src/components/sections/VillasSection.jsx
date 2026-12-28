import { motion } from 'framer-motion';
import { Maximize2, Users, BedDouble } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';
import { fadeUp, CurtainImage, MaskedHeading } from '../ui/MotionPrimitives';

export default function VillasSection({ onSelectVilla, onEnquireVilla }) {
  return (
    <section id="rooms" className="py-20 md:py-32 bg-[#EFECE4]/70 border-y border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#B89B5E] font-medium block mb-3">
              PRIVATE VILLAS & PAVILIONS
            </span>
            <MaskedHeading className="font-editorial text-3xl sm:text-5xl text-[#1C1B19] leading-tight">
              Sanctuaries Crafted for Stillness
            </MaskedHeading>
          </div>
          <p className="text-sm text-[#5C5A54] max-w-md leading-relaxed">
            Each of our eighteen residences is an independent architectural refuge featuring private
            saltwater pools, dedicated butler service, and unobstructed ocean or canopy views.
          </p>
        </div>

        <div className="space-y-24">
          {PROPERTY_CONFIG.villas.map((villa, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={villa.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                variants={fadeUp}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-7 relative group cursor-pointer ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                  onClick={() => onSelectVilla(villa)}
                >
                  <CurtainImage
                    src={villa.image}
                    alt={villa.name}
                    className="bg-[#E4DFD3]"
                    imgClassName="w-full h-[380px] sm:h-[490px] object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute bottom-4 right-4 bg-[#F9F7F2]/95 backdrop-blur-xs px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#1C1B19] flex items-center gap-2 opacity-90 group-hover:opacity-100">
                    <Maximize2 className="w-3 h-3 text-[#B89B5E]" />
                    <span>View Floorplan & Details</span>
                  </div>
                </div>

                <div className={`lg:col-span-5 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#B89B5E] font-medium block">
                    {villa.category}
                  </span>

                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#1C1B19]">
                    {villa.name}
                  </h3>

                  <p className="font-editorial italic text-lg text-[#5C5A54]">{villa.tagline}</p>

                  <p className="text-sm text-[#5C5A54] leading-relaxed">{villa.description}</p>

                  <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#D8D1C2] text-xs">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#5C5A54] block mb-1">
                        Capacity
                      </span>
                      <span className="font-medium text-[#1C1B19] flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#B89B5E]" />
                        {villa.capacity}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#5C5A54] block mb-1">
                        Bedding
                      </span>
                      <span className="font-medium text-[#1C1B19] flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-[#B89B5E]" />
                        {villa.bedConfig.split(' ')[1]} {villa.bedConfig.split(' ')[2]}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#5C5A54] block mb-1">
                        Area
                      </span>
                      <span className="font-medium text-[#1C1B19]">{villa.size}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {villa.facilities.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="text-[11px] px-3 py-1.5 bg-[#F9F7F2] border border-[#E4DFD3] text-[#1C1B19]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] block">
                        Starting From
                      </span>
                      <span className="font-editorial text-2xl text-[#1C1B19]">
                        {villa.startingRate}
                      </span>
                      <span className="text-xs text-[#5C5A54] ml-1.5">/ night</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onSelectVilla(villa)}
                        className="px-5 py-3 border border-[#1A2F26] text-[#1A2F26] hover:bg-[#1A2F26] hover:text-[#F9F7F2] text-[11px] uppercase tracking-[0.18em] font-medium transition-colors"
                      >
                        Explore Villa
                      </button>
                      <button
                        onClick={() => onEnquireVilla(villa.name)}
                        className="px-5 py-3 bg-[#1A2F26] text-[#F9F7F2] hover:bg-[#13221B] text-[11px] uppercase tracking-[0.18em] font-medium transition-colors"
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}