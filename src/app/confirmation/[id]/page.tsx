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
      <div className="px-5 sm:px-10 py-16">
        <p className="italic text-ink-soft">Checking the ledger…</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="px-5 sm:px-10 py-16 max-w-2xl">
        <h1 className="font-[family-name:var(--font-display)] text-5xl leading-none">
          That slip is not in this copy.
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          Holds live in this browser. If you cleared storage, the page is blank
          on purpose.
        </p>
        <Link href="/search" className="inline-block mt-6">
          Back to the date line
        </Link>
      </div>
    );
  }

  const room = roomById(booking.roomId);
  const hotel = room ? hotelById(room.hotelId) : undefined;

  return (
    <div className="px-5 sm:px-10 py-16 max-w-2xl">
      <p className="font-[family-name:var(--font-kicker)] text-xs tracking-[0.35em] uppercase text-oxblood">
        Confirmation · {booking.id}
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-5xl leading-none mt-3">
        {booking.guest.given}, the room is yours.
      </h1>
      <p className="mt-6 text-xl leading-8">
        {room?.name} at {hotel?.name}, {hotel?.place}.{" "}
        {formatStayRange(booking.stay)} for {booking.guests}.{" "}
        {formatMoney(booking.total)}, written in ink, charged nowhere.
      </p>
      <div className="mt-8 flex gap-6 font-[family-name:var(--font-kicker)] text-xs tracking-[0.28em] uppercase">
        <Link href="/stays">Open the ledger</Link>
        <Link href="/search">Find another night</Link>
      </div>
    </div>
  );
}
