import { useState, useEffect } from 'react';
import Snowfall from 'react-snowfall';
import { AnimatePresence } from 'framer-motion';

import { PROPERTY_CONFIG } from './config/propertyConfig';
import { getTomorrowISO, formatReadableDate } from './utils/dateHelpers';
import OpeningIntro from './components/ui/OpeningIntro';
import WhatsAppFloat from './components/ui/WhatsAppFloat';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import BookingBar from './components/sections/BookingBar';
import AboutSection from './components/sections/AboutSection';
import VillasSection from './components/sections/VillasSection';
import ExperiencesSection from './components/sections/ExperiencesSection';
import DiningSection from './components/sections/DiningSection';
import GallerySection from './components/sections/GallerySection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import LocationSection from './components/sections/LocationSection';
import OffersSection from './components/sections/OffersSection';
import FinalCta from './components/sections/FinalCta';
import SanctuaryModals from './components/modals/SanctuaryModals';

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('aurelia_intro_seen');
    }
    return true;
  });

  const handleFinishIntro = () => {
    setShowIntro(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('aurelia_intro_seen', 'true');
    }
  };

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Booking Inquiry State
  const [checkIn, setCheckIn] = useState(() => getTomorrowISO(14));
  const [checkOut, setCheckOut] = useState(() => getTomorrowISO(18));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedVilla, setSelectedVilla] = useState('');
  const [selectedPackage, setSelectedPackage] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inquiryResult, setInquiryResult] = useState(null);

  // Modals & Gallery State
  const [activeVillaModal, setActiveVillaModal] = useState(null);
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredGallery =
    galleryFilter === 'All'
      ? PROPERTY_CONFIG.gallery
      : PROPERTY_CONFIG.gallery.filter((item) => item.category === galleryFilter);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') setLightboxIndex(null);
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev + 1) % filteredGallery.length);
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length);
        }
      } else if (e.key === 'Escape') {
        setActiveVillaModal(null);
        setStoryModalOpen(false);
        setMenuModalOpen(false);
        setPrivacyModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleEnquireVilla = (villaName, packageTitle = '') => {
    setSelectedVilla(villaName);
    setSelectedPackage(packageTitle);
    setActiveVillaModal(null);
    setInquiryResult(null);
    setTimeout(() => scrollToSection('booking-inquiry'), 120);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const errors = {};
    const todayStr = new Date().toISOString().split('T')[0];

    if (!checkIn) errors.checkIn = 'Please select an arrival date.';
    else if (checkIn < todayStr) errors.checkIn = 'Arrival date cannot be in the past.';

    if (!checkOut) errors.checkOut = 'Please select a departure date.';
    else if (checkIn && checkOut <= checkIn) {
      errors.checkOut = 'Departure must be at least one night after arrival.';
    }

    if (adults < 1) errors.adults = 'At least 1 adult is required.';
    if (guestEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      errors.guestEmail = 'Please enter a valid email address.';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    setInquiryResult(null);

    setTimeout(() => {
      const nights = Math.round(
        (new Date(checkOut + 'T00:00:00') - new Date(checkIn + 'T00:00:00')) / (1000 * 60 * 60 * 24)
      );
      setIsSubmitting(false);
      setInquiryResult({
        status: 'sent',
        reference: `AUR-${Math.floor(100000 + Math.random() * 900000)}`,
        nights,
        checkInFormatted: formatReadableDate(checkIn),
        checkOutFormatted: formatReadableDate(checkOut),
        guests: `${adults} Adult${adults > 1 ? 's' : ''}${
          children > 0 ? `, ${children} Child${children > 1 ? 'ren' : ''}` : ''
        }`,
        villa: selectedVilla || 'Any Available Sanctuary Villa',
        email: guestEmail || 'Concierge Direct Callback / Email',
      });
    }, 750);
  };

  const buildWhatsAppUrl = () => {
    const villaText = selectedVilla ? ` for ${selectedVilla}` : '';
    const pkgText = selectedPackage ? ` (${selectedPackage} Offer)` : '';
    const message = `Greetings Aurelia Sanctuary Concierge, I would like to inquire about availability${villaText}${pkgText} from ${formatReadableDate(
      checkIn
    )} to ${formatReadableDate(checkOut)} for ${adults} Adult(s)${
      children > 0 ? ` and ${children} Child(ren)` : ''
    }.`;
    return `https://wa.me/${PROPERTY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Rooms', id: 'rooms' },
    { label: 'Experiences', id: 'experiences' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Offers', id: 'offers' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <div
      className="min-h-screen bg-[#F9F7F2] text-[#1C1B19] selection:bg-[#1A2F26] selection:text-[#F9F7F2] overflow-x-hidden"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        .font-editorial { font-family: 'Playfair Display', Georgia, serif; }
        html { scroll-behavior: smooth; }
      `}</style>

      <AnimatePresence>
        {showIntro && <OpeningIntro onComplete={handleFinishIntro} />}
      </AnimatePresence>

      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 45,
        }}
      >
        <Snowfall
          snowflakeCount={65}
          radius={[1, 3.5]}
          speed={[0.4, 1.5]}
          wind={[-0.3, 0.8]}
          color="rgba(255, 255, 255, 0.75)"
        />
      </div>

      <Navbar
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        navLinks={navLinks}
        scrollToSection={scrollToSection}
      />

      <Hero scrollToSection={scrollToSection} />

      <BookingBar
        checkIn={checkIn}
        setCheckIn={setCheckIn}
        checkOut={checkOut}
        setCheckOut={setCheckOut}
        adults={adults}
        setAdults={setAdults}
        children={children}
        setChildren={setChildren}
        selectedVilla={selectedVilla}
        setSelectedVilla={setSelectedVilla}
        selectedPackage={selectedPackage}
        setSelectedPackage={setSelectedPackage}
        guestEmail={guestEmail}
        setGuestEmail={setGuestEmail}
        formErrors={formErrors}
        setFormErrors={setFormErrors}
        isSubmitting={isSubmitting}
        inquiryResult={inquiryResult}
        setInquiryResult={setInquiryResult}
        handleInquirySubmit={handleInquirySubmit}
        buildWhatsAppUrl={buildWhatsAppUrl}
      />

      <AboutSection onOpenStory={() => setStoryModalOpen(true)} />
      <VillasSection onSelectVilla={setActiveVillaModal} onEnquireVilla={handleEnquireVilla} />
      <ExperiencesSection scrollToSection={scrollToSection} />
      <DiningSection onOpenMenu={() => setMenuModalOpen(true)} scrollToSection={scrollToSection} />
      <GallerySection
        galleryFilter={galleryFilter}
        setGalleryFilter={setGalleryFilter}
        filteredGallery={filteredGallery}
        onOpenLightbox={setLightboxIndex}
      />
      <TestimonialsSection />
      <LocationSection />
      <OffersSection onEnquireVilla={handleEnquireVilla} />
      <FinalCta scrollToSection={scrollToSection} />
      <Footer
        navLinks={navLinks}
        scrollToSection={scrollToSection}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
        buildWhatsAppUrl={buildWhatsAppUrl}
      />

      <SanctuaryModals
        activeVillaModal={activeVillaModal}
        setActiveVillaModal={setActiveVillaModal}
        handleEnquireVilla={handleEnquireVilla}
        storyModalOpen={storyModalOpen}
        setStoryModalOpen={setStoryModalOpen}
        menuModalOpen={menuModalOpen}
        setMenuModalOpen={setMenuModalOpen}
        lightboxIndex={lightboxIndex}
        setLightboxIndex={setLightboxIndex}
        filteredGallery={filteredGallery}
        privacyModalOpen={privacyModalOpen}
        setPrivacyModalOpen={setPrivacyModalOpen}
      />

      <WhatsAppFloat whatsappUrl={buildWhatsAppUrl()} />
    </div>
  );
}