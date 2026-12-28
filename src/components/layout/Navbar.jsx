import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

export default function Navbar({
  isScrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  navLinks,
  scrollToSection,
}) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F9F7F2]/95 backdrop-blur-md border-b border-[#E4DFD3] py-4 shadow-[0_4px_30px_rgba(28,27,25,0.04)]'
            : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3.5 text-left group focus:outline-none"
            aria-label="Aurelia Sanctuary Home"
          >
            <span
              className={`w-10 h-10 flex items-center justify-center border font-editorial text-xl transition-colors duration-500 ${
                isScrolled
                  ? 'border-[#1A2F26] text-[#1A2F26] group-hover:bg-[#1A2F26] group-hover:text-[#F9F7F2]'
                  : 'border-[#F9F7F2]/70 text-[#F9F7F2] group-hover:bg-[#F9F7F2] group-hover:text-[#1A2F26]'
              }`}
            >
              {PROPERTY_CONFIG.brand.monogram}
            </span>
            <div>
              <span
                className={`block font-editorial text-lg md:text-xl tracking-[0.18em] leading-none transition-colors duration-500 ${
                  isScrolled ? 'text-[#1C1B19]' : 'text-[#F9F7F2]'
                }`}
              >
                {PROPERTY_CONFIG.brand.name}
              </span>
              <span
                className={`block text-[9px] tracking-[0.28em] uppercase mt-1 transition-colors duration-500 ${
                  isScrolled ? 'text-[#5C5A54]' : 'text-[#F9F7F2]/80'
                }`}
              >
                {PROPERTY_CONFIG.brand.subName}
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:transition-all after:duration-300 hover:after:w-full ${
                  isScrolled
                    ? 'text-[#1C1B19] hover:text-[#1A2F26] after:bg-[#1A2F26]'
                    : 'text-[#F9F7F2]/90 hover:text-white after:bg-[#B89B5E]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection('booking-inquiry')}
              className={`hidden sm:inline-flex items-center gap-2 px-6 py-3 text-[11px] uppercase tracking-[0.22em] font-medium transition-all duration-300 ${
                isScrolled
                  ? 'bg-[#1A2F26] text-[#F9F7F2] hover:bg-[#13221B]'
                  : 'bg-[#F9F7F2] text-[#1A2F26] hover:bg-[#EFECE4]'
              }`}
            >
              <span>Book Your Stay</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`lg:hidden p-2.5 border transition-colors ${
                isScrolled
                  ? 'border-[#E4DFD3] text-[#1C1B19] hover:bg-[#EFECE4]'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Antique Brass Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[4px] bg-black/10 z-[60] pointer-events-none">
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-full bg-gradient-to-r from-[#B89B5E] via-[#D4AF37] to-[#B89B5E] shadow-[0_0_10px_rgba(212,175,55,0.65)]"
        />
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 bg-[#1A2F26] text-[#F9F7F2] flex flex-col justify-between p-8"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-6">
              <div>
                <span className="font-editorial text-xl tracking-[0.18em] block">
                  {PROPERTY_CONFIG.brand.name}
                </span>
                <span className="text-[9px] tracking-[0.28em] uppercase text-[#B89B5E]">
                  {PROPERTY_CONFIG.brand.subName}
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 border border-white/20 text-[#F9F7F2] hover:bg-white/10"
                aria-label="Close Navigation Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx }}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left font-editorial text-3xl sm:text-4xl text-[#F9F7F2] hover:text-[#B89B5E] transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            <div className="border-t border-white/15 pt-6 space-y-4">
              <button
                onClick={() => scrollToSection('booking-inquiry')}
                className="w-full py-4 bg-[#F9F7F2] text-[#1A2F26] text-xs uppercase tracking-[0.22em] font-medium"
              >
                Book Your Stay
              </button>
              <p className="text-xs text-[#F9F7F2]/60 tracking-wider text-center">
                {PROPERTY_CONFIG.brand.locationShort}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}