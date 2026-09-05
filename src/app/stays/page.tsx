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
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <p className="text-mute">Loading bookings…</p>
      </div>
    );
  }

  if (live.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10">
        <h1 className="text-2xl font-extrabold mb-2">Your bookings</h1>
        <EmptyState
          kicker="None yet"
          title="You have no saved stays."
          body="Search a room and confirm a hold. Bookings stay in this browser only."
          href="/search"
          action="Search stays"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10">
      <h1 className="text-2xl font-extrabold mb-6">Your bookings</h1>
      <ul className="flex flex-col gap-3">
        {live.map((booking) => {
          const room = roomById(booking.roomId);
          const hotel = room ? hotelById(room.hotelId) : undefined;
          return (
            <li
              key={booking.id}
              className="rounded-lg bg-card px-4 py-4 flex flex-wrap justify-between gap-4 ring-1 ring-line shadow-sm"
            >
              <div>
                <p className="text-sm text-mute">
                  {hotel?.place} · {booking.guest.given} {booking.guest.family}
                </p>
                <p className="font-bold text-lg">{room?.name}</p>
                <p className="text-mute text-sm">
                  {formatStayRange(booking.stay)} · {formatMoney(booking.total)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => cancel(booking.id)}
                className="self-end text-sm font-bold text-blue-action hover:underline"
              >
                Cancel booking
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
