import { ArrowRight } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

export default function FinalCta({ scrollToSection }) {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden bg-[#1A2F26] text-[#F9F7F2]">
      <img
        src={PROPERTY_CONFIG.finalCta.image}
        alt="Evening ambiance at Aurelia Sanctuary"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A2F26] via-[#1A2F26]/65 to-[#1A2F26]/80" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6">
        <span className="text-[11px] uppercase tracking-[0.3em] text-[#B89B5E] font-medium block">
          {PROPERTY_CONFIG.finalCta.eyebrow}
        </span>
        <h2 className="font-editorial text-4xl sm:text-6xl text-[#F9F7F2] leading-tight">
          {PROPERTY_CONFIG.finalCta.headline}
        </h2>
        <p className="text-sm sm:text-base text-[#F9F7F2]/85 font-light max-w-xl mx-auto leading-relaxed">
          {PROPERTY_CONFIG.finalCta.subtitle}
        </p>
        <div className="pt-4">
          <button
            onClick={() => scrollToSection('booking-inquiry')}
            className="px-10 py-4 bg-[#F9F7F2] text-[#1A2F26] hover:bg-[#EFECE4] text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 inline-flex items-center gap-3"
          >
            <span>Plan Your Stay</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}