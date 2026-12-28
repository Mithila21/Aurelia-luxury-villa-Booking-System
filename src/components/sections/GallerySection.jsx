import { motion } from 'framer-motion';
import { MaskedHeading } from '../ui/MotionPrimitives';

export default function GallerySection({
  galleryFilter,
  setGalleryFilter,
  filteredGallery,
  onOpenLightbox,
}) {
  return (
    <section id="gallery" className="py-20 md:py-32 max-w-7xl mx-auto px-6 md:px-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#B89B5E] font-medium block mb-3">
            VISUAL ARCHIVE
          </span>
          <MaskedHeading className="font-editorial text-3xl sm:text-5xl text-[#1C1B19]">
            Glimpses of the Sanctuary
          </MaskedHeading>
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'Villas', 'Dining', 'Sanctuary & Coast'].map((cat) => (
            <button
              key={cat}
              onClick={() => setGalleryFilter(cat)}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                galleryFilter === cat
                  ? 'bg-[#1A2F26] text-[#F9F7F2]'
                  : 'bg-[#EFECE4] text-[#5C5A54] hover:text-[#1C1B19]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredGallery.map((item, idx) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onClick={() => onOpenLightbox(idx)}
            className="break-inside-avoid group relative overflow-hidden bg-[#E4DFD3] cursor-pointer"
          >
            <img
              src={item.src}
              alt={item.title}
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                item.aspect === 'tall'
                  ? 'h-[440px]'
                  : item.aspect === 'wide'
                  ? 'h-[270px]'
                  : 'h-[340px]'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-[#F9F7F2]">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#B89B5E]">
                {item.category}
              </span>
              <h3 className="font-editorial text-xl mt-1">{item.title}</h3>
              <p className="text-xs text-[#F9F7F2]/80 mt-1">{item.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}