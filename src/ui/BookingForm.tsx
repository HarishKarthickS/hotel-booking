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
    "w-full bg-transparent border-0 border-b border-ink/40 px-0 py-2 text-lg focus:outline-none focus:border-oxblood";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6 max-w-xl">
      <p className="text-lg text-ink-soft">
        {formatStayRange(stay)} · {formatMoney(total)} · no card, just a name in
        the ledger.
      </p>
      <label className="flex flex-col gap-1">
        <span className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
          Given name
        </span>
        <input className={field} value={given} onChange={(e) => setGiven(e.target.value)} required />
      </label>
      <label className="flex flex-col gap-1">
        <span className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
          Family name
        </span>
        <input className={field} value={family} onChange={(e) => setFamily(e.target.value)} required />
      </label>
      <label className="flex flex-col gap-1">
        <span className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
          Post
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
        <span className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
          Sleeping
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
      {error ? <p className="text-oxblood">{error}</p> : null}
      <button
        type="submit"
        className="h-12 border border-ink bg-ink text-paper font-[family-name:var(--font-kicker)] text-xs tracking-[0.28em] uppercase hover:bg-oxblood hover:border-oxblood"
      >
        Confirm the hold
      </button>
    </form>
  );
}
