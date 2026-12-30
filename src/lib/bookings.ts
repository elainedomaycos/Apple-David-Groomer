import { createContext, useContext } from "react";

export const SERVICES = [
  { name: "Bath & Dry", price: 250 },
  { name: "Basic Grooming", price: 350 },
  { name: "Full Grooming", price: 500 },
  { name: "Nail Trimming", price: 150 },
] as const;

export const PET_TYPES = ["Dog", "Cat", "Rabbit", "Bird", "Hamster"] as const;
export const STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"] as const;

export type Status = (typeof STATUSES)[number];

export type Booking = {
  id: string;
  code: string;
  ownerName: string;
  petName: string;
  petType: string;
  service: string;
  price: number;
  date: string; // yyyy-mm-dd
  time: string; // HH:mm
  status: Status;
};

export function priceFor(service: string) {
  return SERVICES.find((s) => s.name === service)?.price ?? 0;
}

export function formatDate(date: string) {
  if (!date) return "";
  const d = new Date(`${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function formatTime(time: string) {
  if (!time) return "";
  const parts = time.split(":");
  const h = Number(parts[0] ?? 0);
  const m = Number(parts[1] ?? 0);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function peso(n: number) {
  return `₱${n.toLocaleString("en-PH")}`;
}

function dayOffset(days: number) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function makeSeed(): Booking[] {
  return [
    {
      id: "1",
      code: "BK-001",
      ownerName: "Maria Santos",
      petName: "Mochi",
      petType: "Dog",
      service: "Full Grooming",
      price: 500,
      date: dayOffset(1),
      time: "10:00",
      status: "Confirmed",
    },
    {
      id: "2",
      code: "BK-002",
      ownerName: "Juan Dela Cruz",
      petName: "Bruno",
      petType: "Dog",
      service: "Bath & Dry",
      price: 250,
      date: dayOffset(2),
      time: "13:30",
      status: "Pending",
    },
    {
      id: "3",
      code: "BK-003",
      ownerName: "Andrea Lim",
      petName: "Milky",
      petType: "Cat",
      service: "Nail Trimming",
      price: 150,
      date: dayOffset(-1),
      time: "09:00",
      status: "Completed",
    },
  ];
}

export const OLD_SEED: Booking[] = [
  {
    id: "1",
    code: "BK-001",
    ownerName: "Maria Santos",
    petName: "Mochi",
    petType: "Dog",
    service: "Full Grooming",
    price: 500,
    date: "2026-09-15",
    time: "10:00",
    status: "Confirmed",
  },
  {
    id: "2",
    code: "BK-002",
    ownerName: "Juan Dela Cruz",
    petName: "Bruno",
    petType: "Dog",
    service: "Bath & Dry",
    price: 250,
    date: "2026-09-16",
    time: "13:30",
    status: "Pending",
  },
  {
    id: "3",
    code: "BK-003",
    ownerName: "Andrea Lim",
    petName: "Milky",
    petType: "Cat",
    service: "Nail Trimming",
    price: 150,
    date: "2026-09-17",
    time: "09:00",
    status: "Completed",
  },
];

export const BOOKINGS_KEY = "apple-david-bookings";

export type BookingsCtx = {
  bookings: Booking[];
  get: (id: string) => Booking | undefined;
  add: (b: Omit<Booking, "id" | "code">) => Booking;
  update: (id: string, b: Partial<Booking>) => void;
  remove: (id: string) => void;
  hasDuplicate: (petName: string, date: string, time: string, ignoreId?: string) => boolean;
};

export const BookingsContext = createContext<BookingsCtx | null>(null);

export function useBookings() {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw new Error("useBookings must be used inside BookingsProvider");
  return ctx;
}
