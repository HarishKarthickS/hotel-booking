"use client";

import { formatMoney, formatStayRange } from "@/domain";
import { hotelById, roomById } from "@/data";
import { useLocalBookings } from "@/data/booking-store";
import { EmptyState } from "@/ui/EmptyState";

export default function StaysPage() {
  const { bookings, cancel, ready } = useLocalBookings();
  const live = bookings.filter((booking) => booking.status !== "cancelled");

  if (!ready) {
    return (
      <div className="px-5 sm:px-8 py-16">
        <p className="text-mute">Checking held PNRs…</p>
      </div>
    );
  }

  if (live.length === 0) {
    return (
      <div className="px-5 sm:px-8 py-10">
        <p className="text-[10px] tracking-[0.35em] uppercase text-twa">
          Held PNR
        </p>
        <EmptyState
          kicker="Open"
          title="No holds on the strip."
          body="Price a room from the fare table. This browser keeps the PNR; nobody else can see it."
          href="/search"
          action="Open the fare table"
        />
      </div>
    );
  }

  return (
    <div className="px-5 sm:px-8 py-10">
      <p className="text-[10px] tracking-[0.35em] uppercase text-twa">Held PNR</p>
      <h1 className="font-[family-name:var(--font-display)] text-3xl leading-none mt-2 mb-6 text-navy">
        Nights already on the strip.
      </h1>
      <ul className="border-2 border-navy">
        {live.map((booking) => {
          const room = roomById(booking.roomId);
          const hotel = room ? hotelById(room.hotelId) : undefined;
          return (
            <li
              key={booking.id}
              className="border-t first:border-t-0 border-navy-line px-4 py-4 flex flex-wrap justify-between gap-4 bg-sheet even:bg-seat"
            >
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-mute">
                  {hotel?.place} · {booking.guest.given} {booking.guest.family}
                </p>
                <p className="font-semibold text-lg">{room?.name}</p>
                <p className="text-mute">
                  {formatStayRange(booking.stay)} · {formatMoney(booking.total)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => cancel(booking.id)}
                className="self-end text-[11px] tracking-[0.2em] uppercase text-twa"
              >
                Release hold
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
