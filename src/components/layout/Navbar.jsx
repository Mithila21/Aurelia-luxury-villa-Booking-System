import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Menu, X } from 'lucide-react';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Villas', href: '#villas' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#1A2F26]/95 backdrop-blur-md border-b border-[#B89B5E]/20 shadow-lg py-3.5'
          : 'bg-gradient-to-b from-black/55 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#"
          className="flex flex-col group focus:outline-none"
          aria-label={PROPERTY_CONFIG.brand.name}
        >
          <span className="font-editorial text-lg sm:text-xl text-[#F9F7F2] tracking-wide leading-none group-hover:text-[#B89B5E] transition-colors">
            {PROPERTY_CONFIG.brand.name}
          </span>
          <span className="text-[9px] uppercase tracking-[0.28em] text-[#B89B5E] mt-1">
            Private Sanctuary
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.2em] text-[#F9F7F2]/85 hover:text-[#B89B5E] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Reserve + Admin Login */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#booking-inquiry"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-[#B89B5E] hover:bg-[#a88b4f] text-[#14221C] text-[10px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-sm"
          >
            Reserve
          </a>

          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#B89B5E]/45 bg-[#1A2F26]/70 hover:bg-[#1A2F26] text-[#F9F7F2] text-[10px] uppercase tracking-[0.18em] font-medium backdrop-blur-md transition-all duration-300 hover:border-[#B89B5E] shadow-sm"
            title="Owner Admin Login"
          >
            <Lock className="w-3 h-3 text-[#B89B5E]" />
            <span className="hidden sm:inline">Admin</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full border border-white/20 bg-[#1A2F26]/60 text-[#F9F7F2] hover:border-[#B89B5E] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-5 rounded-2xl bg-[#1A2F26]/98 backdrop-blur-xl border border-[#B89B5E]/25 shadow-2xl overflow-hidden">
          <nav className="flex flex-col p-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-xs uppercase tracking-[0.2em] text-[#F9F7F2]/90 hover:bg-white/10 hover:text-[#B89B5E] transition-colors"
              >
                {item.label}
              </a>
            ))}

            <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
              <a
                href="#booking-inquiry"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 rounded-xl bg-[#B89B5E] hover:bg-[#a88b4f] text-[#14221C] text-center text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                Reserve Your Stay
              </a>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="w-full py-2.5 rounded-xl border border-[#B89B5E]/40 text-[#F9F7F2] text-center text-[11px] uppercase tracking-[0.18em] font-medium inline-flex items-center justify-center gap-2 hover:bg-white/5 transition-colors"
              >
                <Lock className="w-3.5 h-3.5 text-[#B89B5E]" />
                Owner Admin Login
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}