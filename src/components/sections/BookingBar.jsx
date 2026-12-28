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
  User,
  Phone,
  Mail,
  Sparkles,
  Moon,
} from 'lucide-react';
import { DayPicker } from '@daypicker/react';
import '@daypicker/react/style.css';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { parseISO, format, differenceInDays } from 'date-fns';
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

  // Inclusive of check-out date
  const bookedRanges = blockedStays.map((d) => ({
    from: parseISO(d.checkIn),
    to: parseISO(d.checkOut),
  }));

  const disabledRanges = [{ before: new Date() }, ...bookedRanges];

  // Inclusive overlap check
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
        submit: 'Selected dates include already booked dates. Please choose different dates.',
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

  const nightCount =
    checkIn && checkOut && checkOut > checkIn
      ? differenceInDays(parseISO(checkOut), parseISO(checkIn))
      : 0;

  return (
    <section
      id="booking-inquiry"
      className="relative z-20 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 -mt-14 md:-mt-20 mb-24 md:mb-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="relative bg-white/95 backdrop-blur-xl border border-[#E4DFD3] rounded-3xl shadow-[0_32px_80px_rgba(26,47,38,0.12)] overflow-hidden"
      >
        {/* Subtle Champagne Gold Accent Bar */}
        <div className="h-1 w-full bg-gradient-to-r from-[#1A2F26] via-[#B89B5E] to-[#1A2F26]" />

        <div className="p-6 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#EFECE4] pb-6 mb-7 gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-[#B89B5E] font-semibold mb-1.5">
                <Sparkles className="w-3 h-3" />
                Reservations Concierge
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl text-[#1A2F26]">
                Request Villa Availability
              </h2>
            </div>

            <div className="flex flex-col sm:items-end gap-2">
              {nightCount > 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A2F26] text-[#F9F7F2] text-[11px] font-medium">
                  <Moon className="w-3 h-3 text-[#B89B5E]" />
                  {nightCount} {nightCount === 1 ? 'Night' : 'Nights'} Selected
                </span>
              )}
              <p className="text-xs text-[#5C5A54] max-w-md md:text-right">
                Pick open dates from the live calendar, then send your inquiry or chat directly on
                WhatsApp.
              </p>
            </div>
          </div>

          {selectedPackage && (
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-[#1A2F26] text-[#F9F7F2] px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] shadow-sm">
              <span>Package: {selectedPackage}</span>
              <button
                type="button"
                onClick={() => setSelectedPackage('')}
                className="hover:text-[#B89B5E] transition-colors cursor-pointer"
                aria-label="Clear selected package"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* LIVE AVAILABILITY CALENDAR */}
          <div className="mb-8 bg-[#FAF8F4] border border-[#E4DFD3] rounded-2xl p-4 sm:p-6 flex flex-col items-center">
            <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-4 text-[11px] text-[#5C5A54]">
              <span className="inline-flex items-center gap-2 uppercase tracking-[0.18em] font-semibold text-[#1A2F26]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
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
              <div className="py-10 flex flex-col items-center gap-2">
                <div className="w-6 h-6 rounded-full border-2 border-[#B89B5E] border-t-transparent animate-spin" />
                <p className="text-xs text-[#5C5A54]">Loading live availability...</p>
              </div>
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

          {/* FORM */}
          <form onSubmit={handleSafeSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Check-In */}
              <div className="flex flex-col">
                <label
                  htmlFor="check-in"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium mb-2 flex items-center gap-1.5"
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
                          'Selected dates include already booked dates. Please choose different dates.',
                      });
                    } else {
                      setFormErrors({ ...formErrors, checkIn: null, submit: null });
                    }
                  }}
                  className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl px-4 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                />
                {formErrors.checkIn && (
                  <span className="text-[11px] text-red-700 mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {formErrors.checkIn}
                  </span>
                )}
              </div>

              {/* Check-Out */}
              <div className="flex flex-col">
                <label
                  htmlFor="check-out"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium mb-2 flex items-center gap-1.5"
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
                          'Selected dates include already booked dates. Please choose different dates.',
                      });
                    } else {
                      setFormErrors({ ...formErrors, checkOut: null, submit: null });
                    }
                  }}
                  className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl px-4 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                />
                {formErrors.checkOut && (
                  <span className="text-[11px] text-red-700 mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {formErrors.checkOut}
                  </span>
                )}
              </div>

              {/* Guests */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col">
                  <label
                    htmlFor="adults"
                    className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium mb-2"
                  >
                    Adults
                  </label>
                  <select
                    id="adults"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl px-3 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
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
                    className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium mb-2"
                  >
                    Children
                  </label>
                  <select
                    id="children"
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl px-3 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                  >
                    {[0, 1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Child' : 'Children'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Villa Preference */}
              <div className="flex flex-col">
                <label
                  htmlFor="villa-pref"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium mb-2"
                >
                  Villa Preference
                </label>
                <select
                  id="villa-pref"
                  value={selectedVilla}
                  onChange={(e) => setSelectedVilla(e.target.value)}
                  className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl px-4 py-3 text-sm text-[#1C1B19] focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                >
                  <option value="">Any Sanctuary Villa</option>
                  {PROPERTY_CONFIG.villas.map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Full Name */}
              <div className="flex flex-col">
                <label
                  htmlFor="guest-name"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium mb-2 flex items-center gap-1.5"
                >
                  <User className="w-3 h-3 text-[#B89B5E]" />
                  <span>
                    Full Name <span className="text-red-600">*</span>
                  </span>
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
                  className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl px-4 py-3 text-sm text-[#1C1B19] placeholder:text-[#5C5A54]/45 focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                />
                {formErrors.guestName && (
                  <span className="text-[11px] text-red-700 mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {formErrors.guestName}
                  </span>
                )}
              </div>

              {/* Mobile Number */}
              <div className="flex flex-col">
                <label
                  htmlFor="guest-phone"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium mb-2 flex items-center gap-1.5"
                >
                  <Phone className="w-3 h-3 text-[#B89B5E]" />
                  <span>
                    Mobile Number <span className="text-red-600">*</span>
                  </span>
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  required
                  placeholder="0779703799"
                  value={guestPhone}
                  onChange={(e) => {
                    setGuestPhone(e.target.value);
                    if (formErrors.guestPhone) setFormErrors({ ...formErrors, guestPhone: null });
                  }}
                  className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl px-4 py-3 text-sm text-[#1C1B19] placeholder:text-[#5C5A54]/45 focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                />
                {formErrors.guestPhone && (
                  <span className="text-[11px] text-red-700 mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {formErrors.guestPhone}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col sm:col-span-2">
                <label
                  htmlFor="guest-email"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium mb-2 flex items-center gap-1.5"
                >
                  <Mail className="w-3 h-3 text-[#B89B5E]" />
                  <span>Your Email (Optional)</span>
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
                  className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl px-4 py-3 text-sm text-[#1C1B19] placeholder:text-[#5C5A54]/45 focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                />
                {formErrors.guestEmail && (
                  <span className="text-[11px] text-red-700 mt-1.5">{formErrors.guestEmail}</span>
                )}
              </div>

              {/* Special Notes */}
              <div className="flex flex-col sm:col-span-2 lg:col-span-3">
                <label
                  htmlFor="special-notes"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium mb-2"
                >
                  Special Notes (Optional)
                </label>
                <input
                  id="special-notes"
                  type="text"
                  placeholder="Early check-in, dietary needs, airport pickup..."
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl px-4 py-3 text-sm text-[#1C1B19] placeholder:text-[#5C5A54]/45 focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                />
              </div>

              {/* Submit Button */}
              <div className="flex flex-col justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[48px] rounded-xl bg-gradient-to-r from-[#1A2F26] to-[#234033] hover:from-[#13221B] hover:to-[#1A2F26] disabled:opacity-60 text-[#F9F7F2] text-[11px] uppercase tracking-[0.2em] font-semibold shadow-lg shadow-[#1A2F26]/20 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Preparing Inquiry...</span>
                  ) : (
                    <>
                      <span>Check Availability</span>
                      <ArrowRight className="w-4 h-4 text-[#B89B5E]" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {formErrors.submit && (
              <div className="mt-4 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-xs text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formErrors.submit}</span>
              </div>
            )}

            {/* Footer WhatsApp Bar */}
            <div className="mt-6 pt-5 border-t border-[#EFECE4] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5C5A54]">
              <span>
                Prefer instant concierge assistance? Send these exact dates directly via WhatsApp.
              </span>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFECE4] hover:bg-[#1A2F26] text-[#1A2F26] hover:text-[#F9F7F2] font-medium transition-all duration-300 w-fit"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="uppercase tracking-[0.16em] text-[10px]">
                  Inquire via WhatsApp
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </form>

          {/* Confirmation Card */}
          <AnimatePresence>
            {inquiryResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 overflow-hidden"
              >
                <div className="bg-[#FAF8F4] border border-[#1A2F26]/20 border-l-4 border-l-[#1A2F26] rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[#1A2F26]">
                      <Check className="w-4 h-4 text-[#B89B5E]" />
                      <span className="text-xs uppercase tracking-[0.2em] font-semibold">
                        Inquiry Logged • Ref #{inquiryResult.reference}
                      </span>
                    </div>
                    <p className="text-sm text-[#1C1B19]">
                      Thank you. Your inquiry for{' '}
                      <strong>
                        {inquiryResult.checkInFormatted} – {inquiryResult.checkOutFormatted}
                      </strong>{' '}
                      ({inquiryResult.nights} {inquiryResult.nights === 1 ? 'night' : 'nights'},{' '}
                      {inquiryResult.guests}) for <strong>{inquiryResult.villa}</strong> is saved.
                    </p>
                    <p className="text-xs text-[#5C5A54]">
                      No payment has been charged. Our team responds within 2 hours.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={buildWhatsAppUrl(inquiryResult.reference)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-[#1A2F26] text-[#F9F7F2] text-[10px] uppercase tracking-[0.18em] hover:bg-[#13221B] transition-colors"
                    >
                      Fast-Track on WhatsApp
                    </a>
                    <button
                      onClick={() => setInquiryResult(null)}
                      className="p-2 rounded-lg text-[#5C5A54] hover:text-[#1C1B19] hover:bg-[#EFECE4] transition-colors cursor-pointer"
                      aria-label="Dismiss confirmation"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}