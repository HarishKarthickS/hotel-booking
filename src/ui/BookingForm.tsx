"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  canBook,
  formatMoney,
  formatStayRange,
  stayTotal,
  StayError,
  type Room,
  type StayDates,
} from "@/domain";
import { loadCatalog } from "@/data";
import { newBookingId, useLocalBookings } from "@/data/booking-store";

export function BookingForm({
  room,
  stay,
  guests,
}: {
  room: Room;
  stay: StayDates;
  guests: number;
}) {
  const router = useRouter();
  const catalog = useMemo(() => loadCatalog(), []);
  const { bookings, add } = useLocalBookings();
  const [given, setGiven] = useState("");
  const [family, setFamily] = useState("");
  const [email, setEmail] = useState("");
  const [party, setParty] = useState(String(guests));
  const [error, setError] = useState<string | null>(null);

  const total = stayTotal(room, stay);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    const headcount = Number(party);
    try {
      canBook(room, stay, headcount, catalog.inventory, [
        ...catalog.bookings,
        ...bookings,
      ]);
    } catch (caught) {
      setError(
        caught instanceof StayError
          ? caught.message
          : "Could not book this room. Check the dates.",
      );
      return;
    }
    if (!given.trim() || !family.trim() || !email.trim()) {
      setError("Enter your name and email to confirm.");
      return;
    }
    const id = newBookingId();
    add({
      id,
      roomId: room.id,
      stay,
      guests: headcount,
      guest: { given: given.trim(), family: family.trim() },
      email: email.trim(),
      status: "confirmed",
      total,
      createdAt: new Date().toISOString(),
    });
    router.push(`/confirmation/${id}`);
  }

  const field =
    "w-full rounded-md bg-card border border-line px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-action";

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-5 max-w-xl rounded-lg bg-card p-5 ring-1 ring-line shadow-sm"
    >
      <p className="text-mute text-sm">
        {formatStayRange(stay)} · {formatMoney(total)} · demo hold, no card
        charged.
      </p>
      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">First name</span>
        <input
          className={field}
          value={given}
          onChange={(e) => setGiven(e.target.value)}
          required
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Last name</span>
        <input
          className={field}
          value={family}
          onChange={(e) => setFamily(e.target.value)}
          required
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Email</span>
        <input
          type="email"
          className={field}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Guests</span>
        <input
          type="number"
          min={1}
          max={room.sleeps}
          className={field}
          value={party}
          onChange={(e) => setParty(e.target.value)}
          required
        />
      </label>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <button
        type="submit"
        className="h-12 rounded-md bg-blue-action text-white font-bold hover:bg-blue-hover"
      >
        Confirm booking · {formatMoney(total)}
      </button>
    </form>
  );
}
