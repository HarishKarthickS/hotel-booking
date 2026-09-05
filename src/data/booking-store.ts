"use client";

import { useCallback, useEffect, useState } from "react";
import type { Booking } from "@/domain";

const KEY = "hotel-booking:stays";

function read(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Booking[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(bookings: Booking[]) {
  window.localStorage.setItem(KEY, JSON.stringify(bookings));
}

export function useLocalBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setBookings(read());
    setReady(true);
  }, []);

  const add = useCallback((booking: Booking) => {
    setBookings((current) => {
      const next = [...current, booking];
      write(next);
      return next;
    });
  }, []);

  const cancel = useCallback((id: string) => {
    setBookings((current) => {
      const next = current.map((booking) =>
        booking.id === id ? { ...booking, status: "cancelled" as const } : booking,
      );
      write(next);
      return next;
    });
  }, []);

  return { bookings, add, cancel, ready };
}

export function newBookingId(): string {
  const stamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 6);
  return `stay-${stamp}-${rand}`;
}
