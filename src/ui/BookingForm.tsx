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
          : "Could not hold the room. Check the dates.",
      );
      return;
    }
    if (!given.trim() || !family.trim() || !email.trim()) {
      setError("Name and a real-looking email, please.");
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
    "w-full bg-seat border border-navy px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-twa";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 max-w-xl">
      <p className="text-mute">
        {formatStayRange(stay)} · {formatMoney(total)} · name only, no fare
        ticket charged.
      </p>
      <label className="flex flex-col gap-1">
        <span className="text-[10px] tracking-[0.28em] uppercase text-twa">
          Given name
        </span>
        <input className={field} value={given} onChange={(e) => setGiven(e.target.value)} required />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-[10px] tracking-[0.28em] uppercase text-twa">
          Family name
        </span>
        <input className={field} value={family} onChange={(e) => setFamily(e.target.value)} required />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-[10px] tracking-[0.28em] uppercase text-twa">
          Contact
        </span>
        <input
          type="email"
          className={field}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-[10px] tracking-[0.28em] uppercase text-twa">
          Pax
        </span>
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
      {error ? <p className="text-twa-deep">{error}</p> : null}
      <button
        type="submit"
        className="h-12 bg-twa text-navy font-[family-name:var(--font-display)] tracking-wide hover:bg-navy hover:text-twa"
      >
        CONFIRM HOLD
      </button>
    </form>
  );
}
