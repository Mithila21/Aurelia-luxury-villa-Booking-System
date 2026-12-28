import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  AlertCircle,
  ArrowRight,
  MessageCircle,
  ArrowUpRight,
  Check,
  X,
} from 'lucide-react';
import { DayPicker } from '@daypicker/react';
import '@daypicker/react/style.css';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { subDays, parseISO, format } from 'date-fns';
import { db } from '../../lib/firebase';
import { PROPERTY_CONFIG } from '../../config/propertyConfig';

export default function BookingBar({
  checkIn,
  setCheckIn,
  checkOut,
  setCheckOut,
  adults,
  setAdults,
  children,
  setChildren,
  selectedVilla,
  setSelectedVilla,
  selectedPackage,
  setSelectedPackage,
  guestName,
  setGuestName,
  guestPhone,
  setGuestPhone,
  guestEmail,
  setGuestEmail,
  specialNotes,
  setSpecialNotes,
  formErrors,
  setFormErrors,
  isSubmitting,
  inquiryResult,
  setInquiryResult,
  handleInquirySubmit,
  buildWhatsAppUrl,
}) {
  const [directStays, setDirectStays] = useState([]);
  const [otaStays, setOtaStays] = useState([]);
  const [loadingCalendar, setLoadingCalendar] = useState(true);

  // 1. Real-time confirmed bookings from Firebase Firestore
  useEffect(() => {
    const q = query(collection(db, 'bookings'), where('status', '==', 'confirmed'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const stays = snap.docs
          .map((doc) => doc.data())
          .filter((d) => d.checkIn && d.checkOut)
          .map((d) => ({ checkIn: d.checkIn, checkOut: d.checkOut }));
        setDirectStays(stays);
        setLoadingCalendar(false);
      },
      (err) => {
        console.error('Could not load confirmed bookings:', err);
        setLoadingCalendar(false);
      }
    );
    return () => unsub();
  }, []);

  // 2. Booking.com dates from serverless API (/api/availability)
  useEffect(() => {
    async function loadOtaDates() {
      try {
        const res = await fetch('/api/availability');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            setOtaStays(
              data
                .filter((b) => b.from && b.to)
                .map((b) => ({ checkIn: b.from, checkOut: b.to }))
            );
          }
        }
      } catch (err) {
        console.warn('OTA calendar unavailable locally (works on Vercel):', err);
      }
    }
    loadOtaDates();
  }, []);

  const blockedStays = [...directStays, ...otaStays];

  const bookedRanges = blockedStays.map((d) => ({
    from: parseISO(d.checkIn),
    to: parseISO(d.checkOut),
  }));

  const disabledRanges = [{ before: new Date() }, ...bookedRanges];

  // Overlap check: blocks any range that crosses an already booked night
  const isRangeOverlapping = (start, end) => {
    if (!start || !end) return false;
    return blockedStays.some((stay) => start <= stay.checkOut && end >= stay.checkIn);
  };

  const handleRangeSelect = (range) => {
    if (!range?.from) return;

    const newFrom = format(range.from, 'yyyy-MM-dd');
    const newTo = range.to ? format(range.to, 'yyyy-MM-dd') : '';

    if (newTo && isRangeOverlapping(newFrom, newTo)) {
      setFormErrors({
        ...formErrors,
        submit: 'Selected dates include already booked nights. Please choose different dates.',
      });
      setCheckIn(newFrom);
      setCheckOut('');
      return;
    }

    setCheckIn(newFrom);
    if (newTo) setCheckOut(newTo);
    setFormErrors({ ...formErrors, checkIn: null, checkOut: null, submit: null });
  };

  const handleSafeSubmit = (e) => {
    e.preventDefault();
    if (isRangeOverlapping(checkIn, checkOut)) {
      setFormErrors({
        ...formErrors,
        submit:
          'These dates overlap with an existing confirmed booking. Please select available dates.',
      });
      return;
    }
    handleInquirySubmit(e);
  };

  const selectedRange = {
    from: checkIn ? parseISO(checkIn) : undefined,
    to: checkOut ? parseISO(checkOut) : undefined,
  };

  return (
    <section
      id="booking-inquiry"
      className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 -mt-12 md:-mt-16 mb-24 md:mb-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#EFECE4] border border-[#E4DFD3] shadow-[0_24px_60px_rgba(26,47,38,0.09)] p-6 sm:p-8 lg:p-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#E4DFD3] pb-5 mb-6 gap-2">
          <div>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#B89B5E] font-medium block mb-1">
              RESERVATIONS CONCIERGE
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19]">
              Request Villa Availability
            </h2>
          </div>
          <p className="text-xs text-[#5C5A54] max-w-md">
            Select available dates from the live calendar below, then submit your inquiry or
            connect directly with our Tangalle desk on WhatsApp.
          </p>
        </div>

        {selectedPackage && (
          <div className="mb-5 inline-flex items-center gap-2.5 bg-[#1A2F26] text-[#F9F7F2] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em]">
            <span>Selected Package: {selectedPackage}</span>
            <button
              type="button"
              onClick={() => setSelectedPackage('')}
              className="hover:text-[#B89B5E]"
              aria-label="Clear selected package"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* LIVE AVAILABILITY CALENDAR */}
        <div className="mb-7 bg-[#F9F7F2] border border-[#E4DFD3] p-4 sm:p-6 flex flex-col items-center">
          <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-4 text-[11px] text-[#5C5A54]">
            <span className="uppercase tracking-[0.18em] font-medium text-[#1A2F26]">
              Live Availability Calendar
            </span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1A2F26]" />
                Selected
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F3E5E3] border border-[#8C3A32]" />
                Booked / Locked
              </span>
            </div>
          </div>

          {loadingCalendar ? (
            <p className="text-xs text-[#5C5A54] py-8">Loading live availability...</p>
          ) : (
            <div className="overflow-x-auto max-w-full">
              <DayPicker
                mode="range"
                selected={selectedRange}
                onSelect={handleRangeSelect}
                disabled={disabledRanges}
                modifiers={{ booked: bookedRanges }}
                modifiersClassNames={{ booked: 'rdp-booked' }}
                excludeDisabled
                numberOfMonths={2}
              />
            </div>
          )}
        </div>

        <form onSubmit={handleSafeSubmit} noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="flex flex-col">
              <label
                htmlFor="check-in"
                className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2 flex items-center gap-1.5"
              >
                <Calendar className="w-3 h-3 text-[#B89B5E]" />
                <span>Check-In</span>
              </label>
              <input
                id="check-in"
                type="date"
                value={checkIn}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => {
                  const newIn = e.target.value;
                  setCheckIn(newIn);
                  if (checkOut && isRangeOverlapping(newIn, checkOut)) {
                    setFormErrors({
                      ...formErrors,
                      checkIn: null,
                      submit:
                        'Selected dates include already booked nights. Please choose different dates.',
                    });
                  } else {
                    setFormErrors({ ...formErrors, checkIn: null, submit: null });
                  }
                }}
                className="bg-[#F9F7F2] border border-[#D8D1C2] px-3.5 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26] transition-colors"
              />
              {formErrors.checkIn && (
                <span className="text-[11px] text-red-700 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  {formErrors.checkIn}
                </span>
              )}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="check-out"
                className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2 flex items-center gap-1.5"
              >
                <Calendar className="w-3 h-3 text-[#B89B5E]" />
                <span>Check-Out</span>
              </label>
              <input
                id="check-out"
                type="date"
                value={checkOut}
                min={checkIn || new Date().toISOString().split('T')[0]}
                onChange={(e) => {
                  const newOut = e.target.value;
                  setCheckOut(newOut);
                  if (checkIn && isRangeOverlapping(checkIn, newOut)) {
                    setFormErrors({
                      ...formErrors,
                      checkOut: null,
                      submit:
                        'Selected dates include already booked nights. Please choose different dates.',
                    });
                  } else {
                    setFormErrors({ ...formErrors, checkOut: null, submit: null });
                  }
                }}
                className="bg-[#F9F7F2] border border-[#D8D1C2] px-3.5 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26] transition-colors"
              />
              {formErrors.checkOut && (
                <span className="text-[11px] text-red-700 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  {formErrors.checkOut}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col">
                <label
                  htmlFor="adults"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
                >
                  Adults
                </label>
                <select
                  id="adults"
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="bg-[#F9F7F2] border border-[#D8D1C2] px-3 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26]"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Adult' : 'Adults'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="children"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
                >
                  Children
                </label>
                <select
                  id="children"
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="bg-[#F9F7F2] border border-[#D8D1C2] px-3 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26]"
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Child' : 'Children'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="villa-pref"
                className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
              >
                Villa Preference
              </label>
              <select
                id="villa-pref"
                value={selectedVilla}
                onChange={(e) => setSelectedVilla(e.target.value)}
                className="bg-[#F9F7F2] border border-[#D8D1C2] px-3.5 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26]"
              >
                <option value="">Any Sanctuary Villa</option>
                {PROPERTY_CONFIG.villas.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="guest-name"
                className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
              >
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="guest-name"
                type="text"
                required
                placeholder="e.g. Kamal Perera"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (formErrors.guestName) setFormErrors({ ...formErrors, guestName: null });
                }}
                className="bg-[#F9F7F2] border border-[#D8D1C2] px-3.5 py-3 text-sm text-[#1C1B19] placeholder:text-[#5C5A54]/50 focus:outline-none focus:border-[#1A2F26]"
              />
              {formErrors.guestName && (
                <span className="text-[11px] text-red-700 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  {formErrors.guestName}
                </span>
              )}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="guest-phone"
                className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
              >
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <input
                id="guest-phone"
                type="tel"
                required
                placeholder="0771234567"
                value={guestPhone}
                onChange={(e) => {
                  setGuestPhone(e.target.value);
                  if (formErrors.guestPhone) setFormErrors({ ...formErrors, guestPhone: null });
                }}
                className="bg-[#F9F7F2] border border-[#D8D1C2] px-3.5 py-3 text-sm text-[#1C1B19] placeholder:text-[#5C5A54]/50 focus:outline-none focus:border-[#1A2F26]"
              />
              {formErrors.guestPhone && (
                <span className="text-[11px] text-red-700 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  {formErrors.guestPhone}
                </span>
              )}
            </div>

            <div className="flex flex-col sm:col-span-2">
              <label
                htmlFor="guest-email"
                className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
              >
                Your Email (Optional)
              </label>
              <input
                id="guest-email"
                type="email"
                placeholder="guest@domain.com"
                value={guestEmail}
                onChange={(e) => {
                  setGuestEmail(e.target.value);
                  if (formErrors.guestEmail) setFormErrors({ ...formErrors, guestEmail: null });
                }}
                className="bg-[#F9F7F2] border border-[#D8D1C2] px-3.5 py-3 text-sm text-[#1C1B19] placeholder:text-[#5C5A54]/50 focus:outline-none focus:border-[#1A2F26]"
              />
              {formErrors.guestEmail && (
                <span className="text-[11px] text-red-700 mt-1.5">{formErrors.guestEmail}</span>
              )}
            </div>

            <div className="flex flex-col sm:col-span-2 lg:col-span-3">
              <label
                htmlFor="special-notes"
                className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
              >
                Special Notes (Optional)
              </label>
              <input
                id="special-notes"
                type="text"
                placeholder="Early check-in, dietary needs, airport pickup..."
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                className="bg-[#F9F7F2] border border-[#D8D1C2] px-3.5 py-3 text-sm text-[#1C1B19] placeholder:text-[#5C5A54]/50 focus:outline-none focus:border-[#1A2F26]"
              />
            </div>

            <div className="flex flex-col justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-[46px] bg-[#1A2F26] hover:bg-[#13221B] disabled:opacity-60 text-[#F9F7F2] text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Preparing Inquiry...</span>
                ) : (
                  <>
                    <span>Check Availability</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {formErrors.submit && (
            <p className="text-xs text-red-700 mt-3 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{formErrors.submit}</span>
            </p>
          )}

          <div className="mt-5 pt-4 border-t border-[#E4DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5C5A54]">
            <span>
              Prefer instant concierge assistance? Send these exact dates directly via WhatsApp.
            </span>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#1A2F26] font-medium hover:text-[#B89B5E] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#1A2F26]" />
              <span className="uppercase tracking-[0.16em] text-[11px]">
                Inquire via WhatsApp
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </form>

        <AnimatePresence>
          {inquiryResult && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 overflow-hidden"
            >
              <div className="bg-[#F9F7F2] border-l-4 border-[#1A2F26] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[#1A2F26]">
                    <Check className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold">
                      Availability Inquiry Logged • Ref #{inquiryResult.reference}
                    </span>
                  </div>
                  <p className="text-sm text-[#1C1B19]">
                    Thank you. Your stay inquiry for{' '}
                    <strong>
                      {inquiryResult.checkInFormatted} – {inquiryResult.checkOutFormatted}
                    </strong>{' '}
                    ({inquiryResult.nights} {inquiryResult.nights === 1 ? 'night' : 'nights'},{' '}
                    {inquiryResult.guests}) for <strong>{inquiryResult.villa}</strong> is ready for
                    our Reservations Team.
                  </p>
                  <p className="text-xs text-[#5C5A54]">
                    Note: This is a non-binding availability inquiry (no payment charged). A
                    dedicated reservations host responds within 2 hours.
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={buildWhatsAppUrl(inquiryResult.reference)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-[#1A2F26] text-[#F9F7F2] text-[10px] uppercase tracking-[0.18em] hover:bg-[#13221B] transition-colors"
                  >
                    Fast-Track on WhatsApp
                  </a>
                  <button
                    onClick={() => setInquiryResult(null)}
                    className="p-2 text-[#5C5A54] hover:text-[#1C1B19]"
                    aria-label="Dismiss confirmation"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}