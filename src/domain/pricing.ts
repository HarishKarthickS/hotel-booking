import type { Room, StayDates } from "./types";
import { nightCount } from "./dates";

export function stayTotal(room: Room, stay: StayDates): number {
  const nights = nightCount(stay);
  if (nights < 1) return 0;
  return nights * room.nightlyRate;
}

export function formatMoney(amount: number, currency: "USD" = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
