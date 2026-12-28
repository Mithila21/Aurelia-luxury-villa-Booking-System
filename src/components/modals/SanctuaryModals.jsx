import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

export default function SanctuaryModals({
  activeVillaModal,
  setActiveVillaModal,
  handleEnquireVilla,
  storyModalOpen,
  setStoryModalOpen,
  menuModalOpen,
  setMenuModalOpen,
  lightboxIndex,
  setLightboxIndex,
  filteredGallery,
  privacyModalOpen,
  setPrivacyModalOpen,
}) {
  return (
    <>
      {/* 1. Villa Detail Modal */}
      <AnimatePresence>
        {activeVillaModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setActiveVillaModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F9F7F2] text-[#1C1B19] max-w-4xl w-full overflow-hidden shadow-2xl border border-[#E4DFD3] my-auto"
            >
              <div className="relative h-64 sm:h-80">
                <img
                  src={activeVillaModal.secondaryImage || activeVillaModal.image}
                  alt={activeVillaModal.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setActiveVillaModal(null)}
                  className="absolute top-4 right-4 p-2.5 bg-[#F9F7F2]/95 text-[#1C1B19] hover:bg-[#1A2F26] hover:text-[#F9F7F2] transition-colors"
                  aria-label="Close Villa Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-10 space-y-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#B89B5E] font-medium">
                    {activeVillaModal.category}
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl mt-1">
                    {activeVillaModal.name}
                  </h3>
                  <p className="text-sm text-[#5C5A54] mt-2 leading-relaxed">
                    {activeVillaModal.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E4DFD3]">
                  <div>
                    <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#1A2F26] font-semibold mb-3">
                      Sanctuary Amenities
                    </h4>
                    <ul className="space-y-2 text-sm text-[#5C5A54]">
                      {activeVillaModal.facilities.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#B89B5E]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#EFECE4] p-6 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54]">
                        Indicative Tariff
                      </span>
                      <p className="font-editorial text-3xl text-[#1C1B19] mt-1">
                        {activeVillaModal.startingRate}{' '}
                        <span className="text-xs font-sans text-[#5C5A54]">/ night</span>
                      </p>
                      <p className="text-xs text-[#5C5A54] mt-1">{activeVillaModal.rateNote}</p>
                    </div>

                    <button
                      onClick={() => handleEnquireVilla(activeVillaModal.name)}
                      className="w-full py-3.5 bg-[#1A2F26] text-[#F9F7F2] hover:bg-[#13221B] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
                    >
                      Inquire for This Villa
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Discover Our Story Modal */}
      <AnimatePresence>
        {storyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            onClick={() => setStoryModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F9F7F2] text-[#1C1B19] max-w-2xl w-full p-8 sm:p-12 relative border border-[#E4DFD3] shadow-2xl"
            >
              <button
                onClick={() => setStoryModalOpen(false)}
                className="absolute top-6 right-6 p-2 text-[#5C5A54] hover:text-[#1C1B19]"
                aria-label="Close Story Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-[10px] uppercase tracking-[0.26em] text-[#B89B5E] font-medium block mb-2">
                ARCHITECTURAL HERITAGE
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl mb-3">
                {PROPERTY_CONFIG.about.storyModal.title}
              </h3>
              <p className="font-editorial italic text-lg text-[#5C5A54] mb-6">
                {PROPERTY_CONFIG.about.storyModal.subtitle}
              </p>

              <div className="space-y-4 text-sm text-[#1C1B19]/85 leading-relaxed font-light">
                {PROPERTY_CONFIG.about.storyModal.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Sample Tasting Menu Modal */}
      <AnimatePresence>
        {menuModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            onClick={() => setMenuModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A2F26] text-[#F9F7F2] max-w-xl w-full p-8 sm:p-12 relative border border-[#B89B5E]/40 shadow-2xl"
            >
              <button
                onClick={() => setMenuModalOpen(false)}
                className="absolute top-6 right-6 p-2 text-[#F9F7F2]/70 hover:text-white"
                aria-label="Close Menu Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center border-b border-white/15 pb-6 mb-8">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#B89B5E]">
                  SAFFRON & SALT
                </span>
                <h3 className="font-editorial text-3xl mt-1">Evening Tide Tasting Menu</h3>
                <p className="text-xs text-[#F9F7F2]/65 mt-1">
                  Sample seasonal progression • Plant-based & Ayurvedic pairings available
                </p>
              </div>

              <div className="space-y-6">
                {PROPERTY_CONFIG.dining.tastingMenu.map((item) => (
                  <div key={item.course} className="text-center space-y-1">
                    <span className="text-[9px] uppercase tracking-[0.26em] text-[#B89B5E]">
                      {item.course}
                    </span>
                    <h4 className="font-editorial text-xl text-[#F9F7F2] capitalize">
                      {item.dish}
                    </h4>
                    <p className="text-xs text-[#F9F7F2]/70 font-light">{item.notes}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Full-Screen Gallery Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0F1814]/95 backdrop-blur-md flex flex-col justify-between p-6 sm:p-10 text-[#F9F7F2]"
            onClick={() => setLightboxIndex(null)}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.24em] text-[#B89B5E]">
                {lightboxIndex + 1} / {filteredGallery.length} •{' '}
                {filteredGallery[lightboxIndex].category}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 border border-white/20 hover:bg-white/10 transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() =>
                  setLightboxIndex(
                    (prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length
                  )
                }
                className="absolute left-0 sm:left-4 z-10 p-3 bg-black/50 border border-white/20 hover:bg-white/15 transition-colors"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.img
                key={filteredGallery[lightboxIndex].id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                src={filteredGallery[lightboxIndex].src}
                alt={filteredGallery[lightboxIndex].title}
                className="max-h-[72vh] max-w-[85vw] object-contain shadow-2xl"
              />

              <button
                onClick={() => setLightboxIndex((prev) => (prev + 1) % filteredGallery.length)}
                className="absolute right-0 sm:right-4 z-10 p-3 bg-black/50 border border-white/20 hover:bg-white/15 transition-colors"
                aria-label="Next Image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center max-w-xl mx-auto">
              <h3 className="font-editorial text-2xl">{filteredGallery[lightboxIndex].title}</h3>
              <p className="text-xs text-[#F9F7F2]/75 mt-1">
                {filteredGallery[lightboxIndex].caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Privacy Policy Modal */}
      <AnimatePresence>
        {privacyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            onClick={() => setPrivacyModalOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F9F7F2] text-[#1C1B19] max-w-lg w-full p-8 border border-[#E4DFD3] space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-2xl">Guest Privacy & Discretion</h3>
                <button
                  onClick={() => setPrivacyModalOpen(false)}
                  className="p-1.5 text-[#5C5A54] hover:text-[#1C1B19]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-[#5C5A54] leading-relaxed">
                Aurelia Sanctuary & Villas treats all reservation inquiries, flight manifests, and
                dietary notes with strict confidentiality. Inquiry details submitted on this website
                are transmitted solely to our Reservations Concierge for bespoke stay planning and
                are never shared with third-party marketers.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}