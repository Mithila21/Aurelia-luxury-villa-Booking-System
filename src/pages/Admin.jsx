import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  updateDoc,
  deleteDoc,
  addDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  Check,
  Trash2,
  LogOut,
  Calendar,
  ArrowLeft,
  Lock,
  Plus,
  AlertCircle,
  UserPlus,
  Wrench,
  Search,
  Phone,
  Mail,
  Users,
  Clock,
  CheckCircle2,
  Sparkles,
  FileText,
} from 'lucide-react';
import { DayPicker } from '@daypicker/react';
import '@daypicker/react/style.css';
import { parseISO, format } from 'date-fns';
import { auth, db } from '../lib/firebase';
import { PROPERTY_CONFIG } from '../config/propertyConfig';

export default function Admin() {
  // Auth state
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  // Bookings state
  const [bookings, setBookings] = useState([]);
  const [otaStays, setOtaStays] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'pending' | 'confirmed'
  const [searchTerm, setSearchTerm] = useState('');
  const [actionError, setActionError] = useState('');

  // Custom delete confirmation modal state
  const [bookingToDelete, setBookingToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Active calendar target & form tab: 'guest' | 'maintenance'
  const [activeTab, setActiveTab] = useState('guest');

  // Form 1: Direct Guest Booking state
  const [guestCheckIn, setGuestCheckIn] = useState('');
  const [guestCheckOut, setGuestCheckOut] = useState('');
  const [guestAdults, setGuestAdults] = useState(2);
  const [guestChildren, setGuestChildren] = useState(0);
  const [guestVilla, setGuestVilla] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestNotes, setGuestNotes] = useState('');
  const [guestError, setGuestError] = useState('');
  const [guestSuccess, setGuestSuccess] = useState('');
  const [addingGuest, setAddingGuest] = useState(false);

  // Form 2: Maintenance / Manual Block state
  const [blockVilla, setBlockVilla] = useState('');
  const [blockCheckIn, setBlockCheckIn] = useState('');
  const [blockCheckOut, setBlockCheckOut] = useState('');
  const [blockNote, setBlockNote] = useState('');
  const [blockError, setBlockError] = useState('');
  const [blockSuccess, setBlockSuccess] = useState('');
  const [blocking, setBlocking] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  // Load Firestore bookings in real time
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setBookings(list);
      },
      (err) => {
        console.error('Firestore listener error:', err);
        setActionError('Unable to load bookings. Check Firestore security rules.');
      }
    );
    return () => unsub();
  }, [user]);

  // Load Booking.com dates from serverless API
  useEffect(() => {
    if (!user) return;
    async function loadOtaDates() {
      try {
        const res = await fetch('/api/availability');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            setOtaStays(
              data
                .filter((b) => b.from && b.to)
                .map((b) => ({ checkIn: b.from, checkOut: b.to, source: 'booking.com' }))
            );
          }
        }
      } catch (err) {
        console.warn('OTA calendar unavailable locally (works on Vercel):', err);
      }
    }
    loadOtaDates();
  }, [user]);

  // Build calendar ranges (inclusive of check-out date)
  const { bookedRanges, pendingRanges, blockedStays } = useMemo(() => {
    const confirmedDocs = bookings
      .filter((b) => b.status === 'confirmed' && b.checkIn && b.checkOut)
      .map((b) => ({ checkIn: b.checkIn, checkOut: b.checkOut }));

    const allBlocked = [...confirmedDocs, ...otaStays];

    const cRanges = allBlocked.map((d) => ({
      from: parseISO(d.checkIn),
      to: parseISO(d.checkOut),
    }));

    const pRanges = bookings
      .filter((b) => b.status === 'pending' && b.checkIn && b.checkOut)
      .map((b) => ({
        from: parseISO(b.checkIn),
        to: parseISO(b.checkOut),
      }));

    return { bookedRanges: cRanges, pendingRanges: pRanges, blockedStays: allBlocked };
  }, [bookings, otaStays]);

  const disabledRanges = useMemo(
    () => [{ before: new Date() }, ...bookedRanges],
    [bookedRanges]
  );

  // Inclusive overlap check (matches calendar locking)
  const isRangeOverlapping = (start, end) => {
    if (!start || !end) return false;
    return blockedStays.some((stay) => start <= stay.checkOut && end >= stay.checkIn);
  };

  const handleRangeSelect = (range) => {
    if (!range?.from) return;

    const newFrom = format(range.from, 'yyyy-MM-dd');
    const newTo = range.to ? format(range.to, 'yyyy-MM-dd') : '';

    if (newTo && isRangeOverlapping(newFrom, newTo)) {
      const msg = 'Selected dates overlap with an already confirmed booking.';
      if (activeTab === 'guest') {
        setGuestError(msg);
        setGuestSuccess('');
        setGuestCheckIn(newFrom);
        setGuestCheckOut('');
      } else {
        setBlockError(msg);
        setBlockSuccess('');
        setBlockCheckIn(newFrom);
        setBlockCheckOut('');
      }
      return;
    }

    if (activeTab === 'guest') {
      setGuestError('');
      setGuestCheckIn(newFrom);
      if (newTo) setGuestCheckOut(newTo);
    } else {
      setBlockError('');
      setBlockCheckIn(newFrom);
      if (newTo) setBlockCheckOut(newTo);
    }
  };

  const selectedRange =
    activeTab === 'guest'
      ? {
          from: guestCheckIn ? parseISO(guestCheckIn) : undefined,
          to: guestCheckOut ? parseISO(guestCheckOut) : undefined,
        }
      : {
          from: blockCheckIn ? parseISO(blockCheckIn) : undefined,
          to: blockCheckOut ? parseISO(blockCheckOut) : undefined,
        };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword('');
    } catch (err) {
      console.error(err);
      setAuthError('Invalid email or password.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  // Prevent confirming overlapping pending inquiries
  const handleConfirm = async (booking) => {
    setActionError('');

    if (isRangeOverlapping(booking.checkIn, booking.checkOut)) {
      setActionError(
        `Cannot confirm ${booking.reference || 'this inquiry'}: dates ${booking.checkIn} to ${booking.checkOut} overlap with an already confirmed booking.`
      );
      return;
    }

    try {
      await updateDoc(doc(db, 'bookings', booking.id), { status: 'confirmed' });
    } catch (err) {
      console.error(err);
      setActionError('Could not confirm booking.');
    }
  };

  // Custom modal delete confirmation handler
  const handleConfirmDelete = async () => {
    if (!bookingToDelete) return;
    setActionError('');
    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'bookings', bookingToDelete.id));
      setBookingToDelete(null);
    } catch (err) {
      console.error(err);
      setActionError('Could not delete booking.');
      setBookingToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  // Form 1 Submit: Add Direct Guest Booking
  const handleAddGuestBooking = async (e) => {
    e.preventDefault();
    setGuestError('');
    setGuestSuccess('');

    if (!guestCheckIn || !guestCheckOut) {
      setGuestError('Please select both check-in and check-out dates.');
      return;
    }
    if (guestCheckOut <= guestCheckIn) {
      setGuestError('Check-out date must be after check-in date.');
      return;
    }
    if (isRangeOverlapping(guestCheckIn, guestCheckOut)) {
      setGuestError('These dates overlap with an existing confirmed booking.');
      return;
    }
    if (!guestName.trim()) {
      setGuestError('Full name is required.');
      return;
    }

    const cleanedPhone = guestPhone.replace(/[\s\-()]/g, '');
    if (!guestPhone.trim()) {
      setGuestError('Mobile number is required.');
      return;
    }
    if (!/^(\+94\d{9}|0\d{9}|\+\d{10,14})$/.test(cleanedPhone)) {
      setGuestError('Please enter a valid mobile number (e.g. 0771234567 or +94 771234567).');
      return;
    }
    if (guestEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      setGuestError('Please enter a valid email address.');
      return;
    }

    setAddingGuest(true);
    try {
      const ref = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
      await addDoc(collection(db, 'bookings'), {
        reference: ref,
        villaId: guestVilla || 'default',
        checkIn: guestCheckIn,
        checkOut: guestCheckOut,
        adults: guestAdults,
        children: guestChildren,
        guestName: guestName.trim(),
        guestPhone: guestPhone.trim(),
        guestEmail: guestEmail.trim() || '',
        specialNotes: guestNotes.trim(),
        status: 'confirmed',
        source: 'admin-direct',
        createdAt: serverTimestamp(),
      });
      setGuestSuccess(`Confirmed booking ${ref} added & dates locked.`);
      setGuestCheckIn('');
      setGuestCheckOut('');
      setGuestAdults(2);
      setGuestChildren(0);
      setGuestVilla('');
      setGuestName('');
      setGuestPhone('');
      setGuestEmail('');
      setGuestNotes('');
    } catch (err) {
      console.error(err);
      setGuestError('Could not add guest booking. Check Firestore security rules.');
    } finally {
      setAddingGuest(false);
    }
  };

  // Form 2 Submit: Maintenance / Owner Hold Block
  const handleManualBlock = async (e) => {
    e.preventDefault();
    setBlockError('');
    setBlockSuccess('');

    if (!blockCheckIn || !blockCheckOut) {
      setBlockError('Please select both check-in and check-out dates.');
      return;
    }
    if (blockCheckOut <= blockCheckIn) {
      setBlockError('Check-out date must be after check-in date.');
      return;
    }
    if (isRangeOverlapping(blockCheckIn, blockCheckOut)) {
      setBlockError('These dates overlap with an existing confirmed booking.');
      return;
    }

    setBlocking(true);
    try {
      const ref = `BLK-${Math.floor(1000 + Math.random() * 9000)}`;
      await addDoc(collection(db, 'bookings'), {
        reference: ref,
        villaId: blockVilla || 'default',
        checkIn: blockCheckIn,
        checkOut: blockCheckOut,
        guestName: '',
        guestPhone: '',
        guestEmail: blockNote.trim() || 'Maintenance / Owner Block',
        specialNotes: '',
        adults: 0,
        children: 0,
        status: 'confirmed',
        source: 'maintenance',
        createdAt: serverTimestamp(),
      });
      setBlockSuccess(`Dates locked under ${ref}.`);
      setBlockCheckIn('');
      setBlockCheckOut('');
      setBlockNote('');
    } catch (err) {
      console.error(err);
      setBlockError('Could not block dates. Check Firestore security rules.');
    } finally {
      setBlocking(false);
    }
  };

  const filteredBookings = useMemo(() => {
    const byStatus = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);
    const term = searchTerm.trim().toLowerCase();
    if (!term) return byStatus;
    return byStatus.filter((b) =>
      [b.reference, b.guestName, b.guestPhone, b.guestEmail, b.villaId, b.source]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(term))
    );
  }, [bookings, filter, searchTerm]);

  const pendingCount = bookings.filter((b) => b.status === 'pending').length;
  const confirmedCount = bookings.filter(
    (b) => b.status === 'confirmed' && b.source !== 'maintenance'
  ).length;
  const maintenanceCount = bookings.filter((b) => b.source === 'maintenance').length;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#14221C] flex flex-col items-center justify-center text-[#F9F7F2] gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#B89B5E] border-t-transparent animate-spin" />
        <p className="text-xs uppercase tracking-[0.24em] text-[#F9F7F2]/75">
          Loading Owner Console
        </p>
      </div>
    );
  }

  // Luxury Login Screen
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#101C17] via-[#1A2F26] to-[#12201A] text-[#F9F7F2] flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#B89B5E]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#B89B5E]/10 blur-3xl" />

        <div className="w-full max-w-md bg-[#F9F7F2] text-[#1C1B19] border border-[#E4DFD3] rounded-2xl p-8 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] relative z-10">
          <div className="flex items-start justify-between mb-8 pb-5 border-b border-[#E4DFD3]">
            <div>
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#B89B5E] font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                {PROPERTY_CONFIG.brand.name}
              </span>
              <h1 className="font-editorial text-3xl mt-1.5 text-[#1A2F26]">Owner Console</h1>
              <p className="text-xs text-[#5C5A54] mt-1">
                Sign in to manage reservations & availability.
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-[#1A2F26] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#B89B5E]" />
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium block mb-1.5"
              >
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#D8D1C2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                placeholder="owner@domain.com"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium block mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-[#D8D1C2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10 transition"
                placeholder="••••••••"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-3.5 rounded-lg bg-[#1A2F26] hover:bg-[#13221B] text-[#F9F7F2] text-xs uppercase tracking-[0.22em] font-medium transition-all shadow-lg shadow-[#1A2F26]/20 disabled:opacity-60 cursor-pointer"
            >
              {signingIn ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-[#E4DFD3] text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#5C5A54] hover:text-[#1A2F26] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Dashboard
  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1C1B19]">
      {/* Luxury Top Bar */}
      <header className="sticky top-0 z-30 bg-[#1A2F26]/95 backdrop-blur-md text-[#F9F7F2] px-6 py-4 border-b border-[#B89B5E]/20 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-[#F9F7F2]/75 hover:text-[#B89B5E] inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Site</span>
            </Link>
            <div className="h-5 w-[1px] bg-white/15" />
            <div>
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#B89B5E] block">
                Owner Console
              </span>
              <h1 className="font-editorial text-lg sm:text-xl leading-tight tracking-wide">
                {PROPERTY_CONFIG.brand.name}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[10px] uppercase tracking-[0.16em] text-[#E4DFD3]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Sync
            </span>
            <span className="hidden lg:inline text-xs text-[#F9F7F2]/65">{user.email}</span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] uppercase tracking-[0.16em] text-[#F9F7F2] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Welcome & KPI Stats */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#1A2F26]">
                Reservations Overview
              </h2>
              <p className="text-xs sm:text-sm text-[#5C5A54] mt-0.5">
                Manage guest inquiries, direct bookings, and maintenance blocks in real time.
              </p>
            </div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8A8478]">
              {format(new Date(), 'EEEE, dd MMM yyyy')}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E4DFD3] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C5A54] font-medium">
                  Total Records
                </span>
                <div className="w-9 h-9 rounded-xl bg-[#EFECE4] flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#1A2F26]" />
                </div>
              </div>
              <p className="font-editorial text-3xl sm:text-4xl mt-3 text-[#1A2F26]">
                {bookings.length}
              </p>
            </div>

            <div className="bg-white border border-[#B89B5E]/40 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8A6F32] font-medium">
                  Pending Review
                </span>
                <div className="w-9 h-9 rounded-xl bg-[#B89B5E]/15 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#8A6F32]" />
                </div>
              </div>
              <p className="font-editorial text-3xl sm:text-4xl mt-3 text-[#8A6F32]">
                {pendingCount}
              </p>
            </div>

            <div className="bg-white border border-[#E4DFD3] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#1A2F26] font-medium">
                  Confirmed Stays
                </span>
                <div className="w-9 h-9 rounded-xl bg-[#1A2F26]/10 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-[#1A2F26]" />
                </div>
              </div>
              <p className="font-editorial text-3xl sm:text-4xl mt-3 text-[#1A2F26]">
                {confirmedCount}
              </p>
            </div>

            <div className="bg-white border border-[#E4DFD3] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C3A32] font-medium">
                  Maintenance
                </span>
                <div className="w-9 h-9 rounded-xl bg-[#F3E5E3] flex items-center justify-center">
                  <Wrench className="w-4 h-4 text-[#8C3A32]" />
                </div>
              </div>
              <p className="font-editorial text-3xl sm:text-4xl mt-3 text-[#8C3A32]">
                {maintenanceCount}
              </p>
            </div>
          </div>
        </section>

        {/* Calendar + Forms Card */}
        <section className="bg-white border border-[#E4DFD3] rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E4DFD3] bg-[#FAF8F4] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#1A2F26] flex items-center justify-center">
                <Calendar className="w-4 h-4 text-[#B89B5E]" />
              </div>
              <div>
                <h2 className="font-editorial text-xl text-[#1A2F26]">
                  Live Availability Calendar
                </h2>
                <p className="text-[11px] text-[#5C5A54]">
                  Click dates below to auto-fill the active booking or maintenance form.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#5C5A54]">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1A2F26]" />
                Selected
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F3E5E3] border border-[#8C3A32]" />
                Booked / Locked
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B89B5E]/35 border border-[#8A6F32]" />
                Pending Inquiry
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* Calendar */}
            <div className="bg-[#F9F7F2] border border-[#E4DFD3] rounded-xl p-4 sm:p-6 flex justify-center overflow-x-auto">
              <DayPicker
                mode="range"
                selected={selectedRange}
                onSelect={handleRangeSelect}
                disabled={disabledRanges}
                modifiers={{ booked: bookedRanges, pending: pendingRanges }}
                modifiersClassNames={{ booked: 'rdp-booked', pending: 'rdp-pending' }}
                excludeDisabled
                numberOfMonths={2}
              />
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-[#EFECE4] rounded-xl w-fit">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('guest');
                  setBlockError('');
                  setBlockSuccess('');
                }}
                className={`px-4 py-2 rounded-lg text-[11px] uppercase tracking-[0.16em] font-medium inline-flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'guest'
                    ? 'bg-[#1A2F26] text-[#F9F7F2] shadow-sm'
                    : 'text-[#5C5A54] hover:text-[#1A2F26]'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                Direct Guest Booking
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('maintenance');
                  setGuestError('');
                  setGuestSuccess('');
                }}
                className={`px-4 py-2 rounded-lg text-[11px] uppercase tracking-[0.16em] font-medium inline-flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'maintenance'
                    ? 'bg-[#1A2F26] text-[#F9F7F2] shadow-sm'
                    : 'text-[#5C5A54] hover:text-[#1A2F26]'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                Maintenance Block
              </button>
            </div>

            {/* FORM 1: Add Direct Guest Booking */}
            {activeTab === 'guest' && (
              <div className="space-y-4">
                <form
                  onSubmit={handleAddGuestBooking}
                  noValidate
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
                >
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Check-In <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="date"
                      value={guestCheckIn}
                      onChange={(e) => setGuestCheckIn(e.target.value)}
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Check-Out <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="date"
                      value={guestCheckOut}
                      onChange={(e) => setGuestCheckOut(e.target.value)}
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                        Adults
                      </label>
                      <select
                        value={guestAdults}
                        onChange={(e) => setGuestAdults(Number(e.target.value))}
                        className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26]"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                        Children
                      </label>
                      <select
                        value={guestChildren}
                        onChange={(e) => setGuestChildren(Number(e.target.value))}
                        className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26]"
                      >
                        {[0, 1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Villa Preference
                    </label>
                    <select
                      value={guestVilla}
                      onChange={(e) => setGuestVilla(e.target.value)}
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26]"
                    >
                      <option value="">Any Sanctuary Villa</option>
                      {PROPERTY_CONFIG.villas.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Kamal Perera"
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="0771234567"
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Guest Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="guest@domain.com"
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Special Notes (Optional)
                    </label>
                    <input
                      type="text"
                      value={guestNotes}
                      onChange={(e) => setGuestNotes(e.target.value)}
                      placeholder="Early check-in, dietary needs, airport pickup..."
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26] focus:ring-2 focus:ring-[#1A2F26]/10"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={addingGuest}
                    className="h-[42px] rounded-lg bg-[#1A2F26] hover:bg-[#13221B] text-[#F9F7F2] text-[11px] uppercase tracking-[0.18em] font-medium inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-60 cursor-pointer transition-colors"
                  >
                    <Check className="w-4 h-4 text-[#B89B5E]" />
                    {addingGuest ? 'Saving...' : 'Confirm & Add Guest'}
                  </button>
                </form>

                {guestError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg text-red-800 px-4 py-3 text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{guestError}</span>
                  </div>
                )}

                {guestSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 px-4 py-3 text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{guestSuccess}</span>
                  </div>
                )}
              </div>
            )}

            {/* FORM 2: Maintenance / Manual Date Blocker */}
            {activeTab === 'maintenance' && (
              <div className="space-y-4">
                <form
                  onSubmit={handleManualBlock}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
                >
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Villa / Room
                    </label>
                    <select
                      value={blockVilla}
                      onChange={(e) => setBlockVilla(e.target.value)}
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26]"
                    >
                      <option value="">All / Default Villa</option>
                      {PROPERTY_CONFIG.villas.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Check-In <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="date"
                      value={blockCheckIn}
                      onChange={(e) => setBlockCheckIn(e.target.value)}
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Check-Out <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="date"
                      value={blockCheckOut}
                      onChange={(e) => setBlockCheckOut(e.target.value)}
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.18em] text-[#5C5A54] font-medium block mb-1.5">
                      Reason / Note
                    </label>
                    <input
                      type="text"
                      value={blockNote}
                      onChange={(e) => setBlockNote(e.target.value)}
                      placeholder="Maintenance / Deep clean"
                      className="w-full bg-[#F9F7F2] border border-[#D8D1C2] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1A2F26]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={blocking}
                    className="h-[42px] rounded-lg bg-[#8C3A32] hover:bg-[#752F28] text-[#F9F7F2] text-[11px] uppercase tracking-[0.18em] font-medium inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-60 cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    {blocking ? 'Blocking...' : 'Lock Dates'}
                  </button>
                </form>

                {blockError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg text-red-800 px-4 py-3 text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{blockError}</span>
                  </div>
                )}

                {blockSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 px-4 py-3 text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{blockSuccess}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Bookings Table Card */}
        <section className="bg-white border border-[#E4DFD3] rounded-2xl shadow-sm overflow-hidden">
          {actionError && (
            <div className="m-5 bg-red-50 border border-red-200 rounded-lg text-red-800 px-4 py-3 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{actionError}</span>
            </div>
          )}

          <div className="px-6 py-5 border-b border-[#E4DFD3] bg-[#FAF8F4] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h2 className="font-editorial text-2xl text-[#1A2F26]">
              Inquiries & Confirmed Stays
            </h2>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Box */}
              <div className="relative">
                <Search className="w-4 h-4 text-[#8A8478] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search name, phone, ref..."
                  className="w-full sm:w-60 bg-white border border-[#D8D1C2] rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-[#1A2F26]"
                />
              </div>

              {/* Filter Pills */}
              <div className="flex gap-1.5 bg-[#EFECE4] p-1 rounded-lg">
                {['all', 'pending', 'confirmed'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1.5 rounded-md text-[10px] uppercase tracking-[0.16em] font-medium transition-all cursor-pointer ${
                      filter === tab
                        ? 'bg-[#1A2F26] text-[#F9F7F2] shadow-sm'
                        : 'text-[#5C5A54] hover:text-[#1A2F26]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <Calendar className="w-8 h-8 text-[#D8D1C2] mx-auto" />
              <p className="text-sm font-medium text-[#5C5A54]">No bookings found</p>
              <p className="text-xs text-[#8A8478]">
                Try changing your filter or search term.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#EFECE4]/70 border-b border-[#E4DFD3] text-[10px] uppercase tracking-[0.2em] text-[#5C5A54]">
                  <tr>
                    <th className="px-5 py-3.5">Ref</th>
                    <th className="px-5 py-3.5">Stay Dates</th>
                    <th className="px-5 py-3.5">Villa</th>
                    <th className="px-5 py-3.5">Guest Details</th>
                    <th className="px-5 py-3.5">Source</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE4]">
                  {filteredBookings.map((b) => {
                    const hasConflict =
                      b.status !== 'confirmed' && isRangeOverlapping(b.checkIn, b.checkOut);

                    return (
                      <tr key={b.id} className="hover:bg-[#FAF8F4] transition-colors">
                        <td className="px-5 py-4 whitespace-nowrap">
                          <span className="font-mono text-xs font-semibold px-2 py-1 rounded bg-[#EFECE4] text-[#1A2F26]">
                            {b.reference || '—'}
                          </span>
                        </td>

                        <td className="px-5 py-4 whitespace-nowrap">
                          <div className="text-xs font-semibold text-[#1C1B19]">
                            {b.checkIn}
                          </div>
                          <div className="text-[11px] text-[#8A8478]">to {b.checkOut}</div>
                        </td>

                        <td className="px-5 py-4 text-xs text-[#5C5A54]">
                          {b.villaId === 'default' || !b.villaId ? 'Any Villa' : b.villaId}
                        </td>

                        <td className="px-5 py-4 space-y-1">
                          {b.guestName && (
                            <div className="font-semibold text-[#1C1B19]">{b.guestName}</div>
                          )}
                          {b.guestPhone && (
                            <a
                              href={`tel:${b.guestPhone}`}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A2F26] hover:text-[#B89B5E] transition-colors"
                            >
                              <Phone className="w-3 h-3" />
                              {b.guestPhone}
                            </a>
                          )}
                          {b.guestEmail && (
                            <div className="flex items-center gap-1.5 text-xs text-[#5C5A54]">
                              <Mail className="w-3 h-3 shrink-0" />
                              <span>{b.guestEmail}</span>
                            </div>
                          )}
                          {b.adults > 0 && (
                            <div className="flex items-center gap-1.5 text-xs text-[#5C5A54]">
                              <Users className="w-3 h-3 shrink-0" />
                              <span>
                                {b.adults} Adult(s)
                                {b.children > 0 ? `, ${b.children} Child(ren)` : ''}
                              </span>
                            </div>
                          )}
                          {b.packageName && (
                            <span className="inline-block text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded bg-[#B89B5E]/15 text-[#8A6F32]">
                              {b.packageName}
                            </span>
                          )}
                          {b.specialNotes && (
                            <div className="text-xs text-[#5C5A54] italic bg-[#F9F7F2] border-l-2 border-[#B89B5E] pl-2 py-0.5 mt-1">
                              {b.specialNotes}
                            </div>
                          )}
                        </td>

                        <td className="px-5 py-4 whitespace-nowrap">
                          <span className="text-[10px] uppercase tracking-[0.16em] text-[#5C5A54] font-medium">
                            {b.source || 'direct'}
                          </span>
                        </td>

                        <td className="px-5 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-semibold ${
                              b.source === 'maintenance'
                                ? 'bg-[#F3E5E3] text-[#8C3A32]'
                                : b.status === 'confirmed'
                                ? 'bg-[#1A2F26] text-[#F9F7F2]'
                                : 'bg-[#B89B5E]/20 text-[#8A6F32]'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                b.source === 'maintenance'
                                  ? 'bg-[#8C3A32]'
                                  : b.status === 'confirmed'
                                  ? 'bg-emerald-400'
                                  : 'bg-[#B89B5E]'
                              }`}
                            />
                            {b.source === 'maintenance' ? 'blocked' : b.status}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            {b.status !== 'confirmed' &&
                              (hasConflict ? (
                                <span
                                  className="px-2.5 py-1.5 rounded-lg bg-[#F3E5E3] text-[#8C3A32] text-[10px] uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-1"
                                  title="Overlaps with an already confirmed booking"
                                >
                                  <AlertCircle className="w-3 h-3" />
                                  Conflict
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleConfirm(b)}
                                  className="px-3 py-1.5 rounded-lg bg-[#1A2F26] hover:bg-[#13221B] text-[#F9F7F2] text-[10px] uppercase tracking-[0.16em] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
                                  title="Confirm & block dates"
                                >
                                  <Check className="w-3 h-3 text-[#B89B5E]" />
                                  Confirm
                                </button>
                              ))}

                            <button
                              onClick={() => setBookingToDelete(b)}
                              className="p-2 rounded-lg border border-[#D8D1C2] text-[#5C5A54] hover:text-red-700 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer"
                              title="Delete"
                              aria-label="Delete booking"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Custom Delete Confirmation Modal */}
      {bookingToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          onClick={() => !deleting && setBookingToDelete(null)}
        >
          <div
            className="w-full max-w-md bg-[#F9F7F2] border border-[#E4DFD3] rounded-2xl p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#F3E5E3] flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-[#8C3A32]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-editorial text-xl text-[#1A2F26]">
                  Delete Record?
                </h3>
                <p className="text-xs text-[#5C5A54] leading-relaxed">
                  You are about to permanently remove{' '}
                  <strong className="text-[#1C1B19]">
                    {bookingToDelete.reference || 'this record'}
                  </strong>
                  {bookingToDelete.guestName ? ` for ${bookingToDelete.guestName}` : ''} (
                  {bookingToDelete.checkIn} to {bookingToDelete.checkOut}). This action
                  cannot be undone and will free up those dates on the calendar.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setBookingToDelete(null)}
                className="px-4 py-2.5 rounded-lg border border-[#D8D1C2] bg-white hover:bg-[#EFECE4] text-[#5C5A54] text-[11px] uppercase tracking-[0.16em] font-medium transition-colors disabled:opacity-60 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="px-4 py-2.5 rounded-lg bg-[#8C3A32] hover:bg-[#752F28] text-[#F9F7F2] text-[11px] uppercase tracking-[0.16em] font-medium inline-flex items-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {deleting ? 'Deleting...' : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}