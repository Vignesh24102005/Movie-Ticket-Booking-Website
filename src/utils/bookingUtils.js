import { SEAT_ROWS, OFFERS } from '../data/moviesData.js';

export const STORAGE_KEYS = {
  bookings: 'cinebook_bookings_v1',
  city: 'cinebook_city_v1',
  reminders: 'cinebook_reminders_v1'
};

export function formatCurrency(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function getNextSevenDays() {
  const days = [];
  const today = new Date();
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  for (let i = 0; i < 7; i += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
      date.getDate()
    ).padStart(2, '0')}`;
    days.push({
      id: iso,
      dayName: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : weekdays[date.getDay()],
      dateNum: String(date.getDate()).padStart(2, '0'),
      month: months[date.getMonth()],
      fullLabel: `${weekdays[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
    });
  }
  return days;
}

// Simple deterministic hash so showtime seat occupancy stays consistent
function hashString(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function getShowtimeKey(movieId, cinemaId, dateId, showTime) {
  return `${movieId}__${cinemaId}__${dateId}__${showTime}`;
}

export function getTierPrice(basePrice, multiplier = 1) {
  return Math.round((basePrice * multiplier) / 10) * 10;
}

export function getOccupiedSeats(showtimeKey, occupancy = 0.5, bookings = []) {
  const occupied = new Set();
  const allSeatIds = [];

  SEAT_ROWS.forEach((rowObj) => {
    rowObj.layout.forEach((num) => {
      if (num !== null) {
        allSeatIds.push(`${rowObj.row}${num}`);
      }
    });
  });

  // Seed realistic pre-booked seat clusters deterministically
  let seed = hashString(showtimeKey);
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Reserve a few seats slightly more heavily in center rows
  const targetCount = Math.floor(allSeatIds.length * Math.min(Math.max(occupancy * 0.65, 0.12), 0.72));
  let attempts = 0;
  while (occupied.size < targetCount && attempts < 250) {
    attempts += 1;
    const idx = Math.floor(nextRand() * allSeatIds.length);
    const seatId = allSeatIds[idx];
    occupied.add(seatId);
    if (occupied.size < targetCount && nextRand() > 0.45 && idx + 1 < allSeatIds.length) {
      occupied.add(allSeatIds[idx + 1]);
    }
  }

  // Merge user's confirmed (non-cancelled) bookings from localStorage
  bookings.forEach((booking) => {
    if (booking.status === 'confirmed' && booking.showtimeKey === showtimeKey) {
      booking.seats.forEach((seat) => occupied.add(seat.id));
    }
  });

  return occupied;
}

export function getSeatTierInfo(rowLetter, multiplier = 1) {
  const rowObj = SEAT_ROWS.find((r) => r.row === rowLetter);
  if (!rowObj) {
    return { tier: 'silver', tierLabel: 'Silver Classic', price: getTierPrice(210, multiplier) };
  }
  return {
    tier: rowObj.tier,
    tierLabel: rowObj.tierLabel,
    price: getTierPrice(rowObj.basePrice, multiplier)
  };
}

export function getAvailabilityMeta(occupancy) {
  if (occupancy >= 0.85) {
    return { label: 'Almost Full', className: 'status-fast' };
  }
  if (occupancy >= 0.6) {
    return { label: 'Filling Fast', className: 'status-filling' };
  }
  return { label: 'Available', className: 'status-available' };
}

export function calculateDiscount(promoCode, ticketTotal, snackTotal, format) {
  const code = (promoCode || '').trim().toUpperCase();
  if (!code) return { applied: null, discount: 0, error: '' };

  const offer = OFFERS.find((item) => item.code === code);
  if (!offer) {
    return { applied: null, discount: 0, error: 'Invalid promo code. Try FIRST100, MOVIE20, or IMAX150.' };
  }

  const grandSubtotal = ticketTotal + snackTotal;
  if (offer.code === 'IMAX150' && format !== 'IMAX' && format !== '4DX') {
    return { applied: null, discount: 0, error: 'IMAX150 is valid only for IMAX or 4DX shows.' };
  }
  if (offer.code === 'SNACK50' && snackTotal < offer.minAmount) {
    return {
      applied: null,
      discount: 0,
      error: `Add at least ${formatCurrency(offer.minAmount)} in snacks to use SNACK50.`
    };
  }
  if (offer.code !== 'SNACK50' && grandSubtotal < offer.minAmount) {
    return {
      applied: null,
      discount: 0,
      error: `Minimum order of ${formatCurrency(offer.minAmount)} required for ${offer.code}.`
    };
  }

  let discount = 0;
  if (offer.type === 'flat') {
    discount = offer.value;
  } else if (offer.type === 'percent') {
    discount = Math.round((grandSubtotal * offer.value) / 100);
    if (offer.maxDiscount) {
      discount = Math.min(discount, offer.maxDiscount);
    }
  }

  return { applied: offer, discount: Math.min(discount, grandSubtotal), error: '' };
}

export function calculateFees(ticketCount, ticketSubtotal, snackSubtotal, discount = 0) {
  const convenienceFee = ticketCount * 28;
  const gst = Math.round(convenienceFee * 0.18);
  const grandTotal = Math.max(ticketSubtotal + snackSubtotal + convenienceFee + gst - discount, 0);
  return { convenienceFee, gst, grandTotal };
}

export function generateBookingId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let part = '';
  for (let i = 0; i < 6; i += 1) {
    part += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `CB-${part}`;
}

export function generateQrMatrix(text, size = 15) {
  const matrix = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (rowOffset, colOffset) => {
    for (let r = 0; r < 5; r += 1) {
      for (let c = 0; c < 5; c += 1) {
        const isBorder = r === 0 || r === 4 || c === 0 || c === 4;
        const isCenter = r === 2 && c === 2;
        matrix[rowOffset + r][colOffset + c] = isBorder || isCenter;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 5);
  placeFinder(size - 5, 0);

  let seed = hashString(text || 'CINEBOOK');
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inTopLeft = r < 6 && c < 6;
      const inTopRight = r < 6 && c >= size - 6;
      const inBottomLeft = r >= size - 6 && c < 6;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      seed = (seed * 1664525 + 1013904223) >>> 0;
      matrix[r][c] = (seed % 100) < 48;
    }
  }
  return matrix;
}

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
