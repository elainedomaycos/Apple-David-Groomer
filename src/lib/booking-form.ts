import { priceFor, type Booking, type Status } from "@/lib/bookings";

export type FormValues = {
  ownerName: string;
  petName: string;
  petType: string;
  service: string;
  date: string;
  time: string;
  status: Status;
};

export const emptyValues: FormValues = {
  ownerName: "",
  petName: "",
  petType: "",
  service: "",
  date: "",
  time: "",
  status: "Pending",
};

export function valuesFrom(b: Booking): FormValues {
  return {
    ownerName: b.ownerName,
    petName: b.petName,
    petType: b.petType,
    service: b.service,
    date: b.date,
    time: b.time,
    status: b.status,
  };
}

const nameRe = /^[A-Za-z][A-Za-z\s.'-]*$/;

export function validate(v: FormValues, duplicate: boolean) {
  const e: Partial<Record<keyof FormValues | "duplicate", string>> = {};

  if (!v.ownerName.trim()) e.ownerName = "Owner name is required.";
  else if (!nameRe.test(v.ownerName.trim()))
    e.ownerName = "Owner name can only contain letters and spaces.";

  if (!v.petName.trim()) e.petName = "Pet name is required.";
  else if (!nameRe.test(v.petName.trim()))
    e.petName = "Pet name can only contain letters and spaces.";

  if (!v.petType) e.petType = "Pet type is required.";
  if (!v.service) e.service = "Service is required.";
  else if (priceFor(v.service) <= 0) e.service = "Price must be greater than ₱0.";

  if (!v.date) e.date = "Appointment date is required.";
  else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(`${v.date}T00:00:00`) < today) e.date = "Appointment date cannot be in the past.";
  }

  if (!v.time) e.time = "Appointment time is required.";

  if (duplicate) e.duplicate = "This pet already has a booking at this date and time.";

  return e;
}
