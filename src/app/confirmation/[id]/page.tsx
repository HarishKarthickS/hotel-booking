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
      <div className="px-5 sm:px-8 py-16">
        <p className="text-mute">Checking held PNRs…</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="px-5 sm:px-8 py-16 max-w-2xl">
        <h1 className="font-[family-name:var(--font-display)] text-3xl leading-none text-navy">
          That PNR is not in this copy.
        </h1>
        <p className="mt-4 text-mute leading-7">
          Holds live in this browser. If you cleared storage, the strip is blank
          on purpose.
        </p>
        <Link href="/search" className="inline-block mt-6 text-twa uppercase tracking-widest text-xs">
          Back to the fare table
        </Link>
      </div>
    );
  }

  const room = roomById(booking.roomId);
  const hotel = room ? hotelById(room.hotelId) : undefined;

  return (
    <div className="px-5 sm:px-8 py-16 max-w-2xl">
      <p className="text-[10px] tracking-[0.35em] uppercase text-twa">
        Confirmed · {booking.id}
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-3xl leading-none mt-3 text-navy">
        {booking.guest.given}, seat held.
      </h1>
      <p className="mt-6 leading-8">
        {room?.name} at {hotel?.name}, {hotel?.place}.{" "}
        {formatStayRange(booking.stay)} for {booking.guests} pax.{" "}
        {formatMoney(booking.total)}, listed, charged nowhere.
      </p>
      <p className="mt-5 stub inline-block text-[10px] tracking-[0.2em] uppercase font-[family-name:var(--font-display)] px-4 py-2">
        PAX COPY
      </p>
      <div className="mt-8 flex gap-6 text-[11px] tracking-[0.24em] uppercase">
        <Link href="/stays" className="text-twa">
          Open held PNR
        </Link>
        <Link href="/search">Find another night</Link>
      </div>
    </div>
  );
}
