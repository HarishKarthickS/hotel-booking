"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { formatMoney, formatStayRange } from "@/domain";
import { hotelById, roomById } from "@/data";
import { useLocalBookings } from "@/data/booking-store";

export default function ConfirmationPage() {
  const params = useParams<{ id: string }>();
  const { bookings, ready } = useLocalBookings();
  const booking = bookings.find((item) => item.id === params.id);

  if (!ready) {
    return (
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <p className="text-mute">Loading booking…</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-16">
        <h1 className="text-3xl font-extrabold leading-tight">
          Booking not found
        </h1>
        <p className="mt-4 text-mute leading-7">
          Holds live in this browser. If you cleared storage, the list is empty.
        </p>
        <Link
          href="/search"
          className="inline-block mt-6 text-sm font-bold text-blue-action no-underline hover:underline"
        >
          Back to search
        </Link>
      </div>
    );
  }

  const room = roomById(booking.roomId);
  const hotel = room ? hotelById(room.hotelId) : undefined;

  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-16">
      <p className="text-sm font-semibold text-ok">Confirmed · {booking.id}</p>
      <h1 className="text-3xl font-extrabold mt-2 leading-tight">
        Your stay is booked, {booking.guest.given}.
      </h1>
      <div className="mt-6 rounded-lg bg-card p-5 ring-1 ring-line">
        <p className="font-bold">
          {room?.name} at {hotel?.name}
        </p>
        <p className="mt-2 text-mute">
          {hotel?.place} · {formatStayRange(booking.stay)} · {booking.guests}{" "}
          {booking.guests === 1 ? "guest" : "guests"}
        </p>
        <p className="mt-3 font-extrabold">{formatMoney(booking.total)}</p>
        <p className="mt-1 text-sm text-mute">Demo hold — nothing was charged.</p>
      </div>
      <div className="mt-8 flex gap-6 text-sm font-bold">
        <Link href="/stays" className="text-blue-action no-underline hover:underline">
          View bookings
        </Link>
        <Link href="/search" className="no-underline hover:underline">
          Search again
        </Link>
      </div>
    </div>
  );
}
