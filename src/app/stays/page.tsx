"use client";

import Link from "next/link";
import { formatMoney, formatStayRange } from "@/domain";
import { hotelById, roomById } from "@/data";
import { useLocalBookings } from "@/data/booking-store";

export default function StaysPage() {
  const { bookings, cancel, ready } = useLocalBookings();
  const live = bookings.filter((booking) => booking.status !== "cancelled");

  if (!ready) {
    return (
      <div className="px-5 sm:px-10 py-16">
        <p className="italic text-ink-soft">Checking the ledger…</p>
      </div>
    );
  }

  if (live.length === 0) {
    return (
      <div className="px-5 sm:px-10 py-16 max-w-2xl">
        <p className="font-[family-name:var(--font-kicker)] text-xs tracking-[0.35em] uppercase text-oxblood">
          Ledger
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-5xl leading-none mt-3">
          The ledger is still empty.
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          Hold a room from the date line. This browser keeps the slips; nobody
          else can see them.
        </p>
        <Link href="/search" className="inline-block mt-6">
          Set some dates
        </Link>
      </div>
    );
  }

  return (
    <div className="px-5 sm:px-10 py-10">
      <p className="font-[family-name:var(--font-kicker)] text-xs tracking-[0.35em] uppercase text-oxblood">
        Ledger
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-5xl leading-none mt-2 mb-8">
        Nights you have already claimed.
      </h1>
      <ul>
        {live.map((booking) => {
          const room = roomById(booking.roomId);
          const hotel = room ? hotelById(room.hotelId) : undefined;
          return (
            <li
              key={booking.id}
              className="border-t border-ink py-6 flex flex-wrap justify-between gap-4"
            >
              <div>
                <p className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.24em] uppercase text-folio">
                  {hotel?.place} · {booking.guest.given} {booking.guest.family}
                </p>
                <p className="font-[family-name:var(--font-display)] text-3xl">
                  {room?.name}
                </p>
                <p className="text-ink-soft">
                  {formatStayRange(booking.stay)} · {formatMoney(booking.total)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => cancel(booking.id)}
                className="self-end font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.24em] uppercase text-oxblood"
              >
                Release the hold
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
