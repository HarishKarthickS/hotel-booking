import type { StayDates } from "./types";

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

export function parseIsoDay(value: string): Date {
  if (!ISO_DAY.test(value)) {
    throw new Error(`Expected a calendar day like 2026-09-12, got "${value}".`);
  }
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Could not read the day "${value}".`);
  }
  return date;
}

export function toIsoDay(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(isoDay: string, days: number): string {
  const date = parseIsoDay(isoDay);
  date.setDate(date.getDate() + days);
  return toIsoDay(date);
}

export function nightCount(stay: StayDates): number {
  const start = parseIsoDay(stay.checkIn);
  const end = parseIsoDay(stay.checkOut);
  const ms = end.getTime() - start.getTime();
  return Math.round(ms / 86_400_000);
}

export function eachNight(stay: StayDates): string[] {
  const nights = nightCount(stay);
  const days: string[] = [];
  for (let i = 0; i < nights; i += 1) {
    days.push(addDays(stay.checkIn, i));
  }
  return days;
}

export function formatIssueDate(isoDay: string): string {
  const date = parseIsoDay(isoDay);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatStayRange(stay: StayDates): string {
  return `${formatIssueDate(stay.checkIn)} — ${formatIssueDate(stay.checkOut)}`;
}

export function defaultStay(from = new Date()): StayDates {
  const start = new Date(from);
  start.setDate(start.getDate() + 21);
  const end = new Date(start);
  end.setDate(end.getDate() + 3);
  return { checkIn: toIsoDay(start), checkOut: toIsoDay(end) };
}
