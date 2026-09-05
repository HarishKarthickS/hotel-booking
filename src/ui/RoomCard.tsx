import Link from "next/link";
import type { RoomAvailability, StayDates } from "@/domain";
import { formatMoney } from "@/domain";

const codeByKind = {
  attic: "ATT",
  garden: "GDN",
  harbor: "HBR",
  cliff: "CLF",
  courtyard: "CTY",
} as const;

export function RoomCard({
  item,
  stay,
  guests,
}: {
  item: RoomAvailability;
  stay: StayDates;
  guests: number;
}) {
  const href = `/rooms/${item.room.id}?checkIn=${stay.checkIn}&checkOut=${stay.checkOut}&guests=${guests}`;

  return (
    <article className="fare-row grid grid-cols-12 gap-0 items-center text-navy even:bg-seat bg-sheet hover:bg-twa/10">
      <div className="col-span-2 sm:col-span-1 px-3 py-3 font-[family-name:var(--font-display)] text-twa text-sm">
        {codeByKind[item.room.kind]}
      </div>
      <div className="col-span-10 sm:col-span-4 px-3 py-3">
        <Link href={href} className="no-underline font-semibold hover:text-twa">
          {item.room.name}
        </Link>
        <p className="text-[11px] uppercase tracking-wider text-mute">
          {item.hotel.name} · {item.hotel.place}
        </p>
      </div>
      <p className="hidden sm:block col-span-2 px-3 py-3 text-sm uppercase tracking-wide">
        sleeps {item.room.sleeps}
      </p>
      <p className="hidden md:block col-span-2 px-3 py-3 text-sm">
        {item.remaining === 1 ? "1 seat" : `${item.remaining} seats`}
      </p>
      <div className="col-span-12 sm:col-span-3 md:col-span-3 px-3 py-3 flex items-center justify-between sm:justify-end gap-3">
        <span className="font-[family-name:var(--font-display)] text-lg text-twa">
          {formatMoney(item.total)}
        </span>
        <Link
          href={href}
          className="text-[10px] tracking-[0.2em] uppercase no-underline border border-navy px-2 py-1 hover:bg-navy hover:text-seat"
        >
          Hold
        </Link>
      </div>
    </article>
  );
}
