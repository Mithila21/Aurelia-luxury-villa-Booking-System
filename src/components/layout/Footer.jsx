import { Mail, Phone, MessageCircle } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

export default function Footer({ navLinks, scrollToSection, onOpenPrivacy, buildWhatsAppUrl }) {
  return (
    <footer
      id="contact"
      className="bg-[#14221C] text-[#F9F7F2]/85 pt-20 pb-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 border border-[#B89B5E] text-[#F9F7F2] font-editorial text-xl flex items-center justify-center">
                {PROPERTY_CONFIG.brand.monogram}
              </span>
              <div>
                <span className="font-editorial text-xl tracking-[0.18em] text-[#F9F7F2] block leading-none">
                  {PROPERTY_CONFIG.brand.name}
                </span>
                <span className="text-[9px] tracking-[0.28em] uppercase text-[#B89B5E] block mt-1">
                  {PROPERTY_CONFIG.brand.subName}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#F9F7F2]/70 font-light leading-relaxed max-w-sm">
              An intimate collection of eighteen private coastal villas on Sri Lanka’s southern
              headland, dedicated to architectural quietude, holistic Ayurveda, and unhurried
              coastal hospitality.
            </p>

            <p className="text-[10px] uppercase tracking-[0.25em] text-[#B89B5E]">
              {PROPERTY_CONFIG.brand.established} • {PROPERTY_CONFIG.brand.locationShort}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#B89B5E] font-medium">
              The Sanctuary
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-[#F9F7F2]/75 hover:text-[#F9F7F2] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#B89B5E] font-medium">
              Reservations & Concierge
            </h3>
            <div className="space-y-3 text-sm text-[#F9F7F2]/80">
              <a
                href={`mailto:${PROPERTY_CONFIG.contact.email}`}
                className="flex items-center gap-3 hover:text-[#B89B5E] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B89B5E] shrink-0" />
                <span>{PROPERTY_CONFIG.contact.email}</span>
              </a>
              <a
                href={`tel:${PROPERTY_CONFIG.contact.phone}`}
                className="flex items-center gap-3 hover:text-[#B89B5E] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B89B5E] shrink-0" />
                <span>{PROPERTY_CONFIG.contact.phone}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[#B89B5E] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B89B5E] shrink-0" />
                <span>WhatsApp Private Concierge</span>
              </a>
            </div>

            <div className="pt-4 flex items-center gap-5 text-xs uppercase tracking-[0.18em] text-[#F9F7F2]/60">
              {PROPERTY_CONFIG.contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-[#B89B5E] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F9F7F2]/50">
          <p>
            © {new Date().getFullYear()} {PROPERTY_CONFIG.brand.name}{' '}
            {PROPERTY_CONFIG.brand.subName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button onClick={onOpenPrivacy} className="hover:text-[#F9F7F2] transition-colors">
              Privacy Policy
            </button>
            <button
              onClick={() => scrollToSection('booking-inquiry')}
              className="hover:text-[#F9F7F2] transition-colors"
            >
              Sustainability Charter
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}