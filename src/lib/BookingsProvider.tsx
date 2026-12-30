import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  BOOKINGS_KEY,
  BookingsContext,
  OLD_SEED,
  makeSeed,
  type Booking,
  type BookingsCtx,
} from "@/lib/bookings";

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(makeSeed);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Booking[];
      if (JSON.stringify(parsed) === JSON.stringify(OLD_SEED)) setBookings(makeSeed());
      else setBookings(parsed);
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      /* ignore quota errors */
    }
  }, [bookings]);

  const value = useMemo<BookingsCtx>(
    () => ({
      bookings,
      get: (id) => bookings.find((b) => b.id === id),
      add: (data) => {
        const next = bookings.reduce((max, b) => {
          const n = Number(b.code.replace(/\D/g, ""));
          return Number.isFinite(n) && n > max ? n : max;
        }, 0);
        const booking: Booking = {
          ...data,
          id: crypto.randomUUID(),
          code: `BK-${String(next + 1).padStart(3, "0")}`,
        };
        setBookings((prev) => [...prev, booking]);
        return booking;
      },
      update: (id, patch) =>
        setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b))),
      remove: (id) => setBookings((prev) => prev.filter((b) => b.id !== id)),
      hasDuplicate: (petName, date, time, ignoreId) =>
        bookings.some(
          (b) =>
            b.id !== ignoreId &&
            b.petName.trim().toLowerCase() === petName.trim().toLowerCase() &&
            b.date === date &&
            b.time === time,
        ),
    }),
    [bookings],
  );

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
}
