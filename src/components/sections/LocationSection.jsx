import { Compass, ArrowUpRight, MapPin } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

export default function LocationSection() {
  return (
    <section className="py-20 md:py-32 max-w-7xl mx-auto px-6 md:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 relative">
          <div className="overflow-hidden bg-[#E4DFD3]">
            <img
              src={PROPERTY_CONFIG.location.image}
              alt="Scenic coastline near Tangalle, Southern Sri Lanka"
              className="w-full h-[400px] sm:h-[480px] object-cover"
            />
          </div>

          <div className="bg-[#1A2F26] text-[#F9F7F2] p-6 sm:p-8 sm:max-w-sm sm:-mt-24 sm:ml-8 relative z-10 shadow-xl">
            <div className="flex items-center gap-2 text-[#B89B5E] text-[10px] uppercase tracking-[0.24em] mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>SOUTHERN HEADLAND</span>
            </div>
            <p className="font-editorial text-xl mb-1">{PROPERTY_CONFIG.brand.locationShort}</p>
            <p className="text-xs text-[#F9F7F2]/75 mb-4">{PROPERTY_CONFIG.contact.address}</p>
            <a
              href={PROPERTY_CONFIG.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#B89B5E] hover:text-[#F9F7F2] transition-colors"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#B89B5E] font-medium block">
            {PROPERTY_CONFIG.location.eyebrow}
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#1C1B19] leading-tight">
            {PROPERTY_CONFIG.location.headline}
          </h2>
          <p className="text-sm sm:text-base text-[#5C5A54] leading-relaxed font-light">
            {PROPERTY_CONFIG.location.description}
          </p>

          <div className="divide-y divide-[#E4DFD3] border-y border-[#E4DFD3]">
            {PROPERTY_CONFIG.location.highlights.map((item) => (
              <div key={item.name} className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-[#1C1B19] flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#B89B5E] shrink-0" />
                  {item.name}
                </span>
                <span className="text-xs text-[#5C5A54] text-right">{item.detail}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <a
              href={PROPERTY_CONFIG.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#1A2F26] text-[#1A2F26] hover:bg-[#1A2F26] hover:text-[#F9F7F2] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              <span>Get Arrival Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}