import Link from "next/link";
import type { RoomAvailability, StayDates } from "@/domain";
import { formatMoney } from "@/domain";
import { ColorPlate } from "@/ui/ColorPlate";

const toneByKind = {
  attic: "lagoon",
  garden: "grove",
  harbor: "harbor",
  cliff: "river",
  courtyard: "grove",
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
    <article className="flex flex-col sm:flex-row gap-0 overflow-hidden rounded-lg bg-card ring-1 ring-line shadow-sm hover:shadow-md transition-shadow">
      <ColorPlate
        tone={toneByKind[item.room.kind]}
        caption={item.hotel.place}
        className="h-40 sm:h-auto sm:w-56 shrink-0"
      />
      <div className="flex flex-1 flex-col sm:flex-row gap-4 p-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-mute">
            {item.hotel.name} · {item.hotel.place}
          </p>
          <h2 className="mt-1 text-lg font-bold leading-snug">
            <Link href={href} className="no-underline text-blue hover:underline">
              {item.room.name}
            </Link>
          </h2>
          <p className="mt-2 text-sm text-mute">
            Sleeps {item.room.sleeps} · {item.room.squareMeters} m² ·{" "}
            {item.remaining === 1
              ? "1 room left"
              : `${item.remaining} rooms left`}
          </p>
          <p className="mt-1 text-sm text-mute line-clamp-2">{item.room.notes}</p>
        </div>
        <div className="flex sm:flex-col items-end justify-between sm:justify-end gap-2 sm:text-right shrink-0">
          <div>
            <p className="text-xs text-mute">Total stay</p>
            <p className="text-xl font-extrabold tracking-tight">
              {formatMoney(item.total)}
            </p>
            <p className="text-xs text-mute">includes listed nights</p>
          </div>
          <Link
            href={href}
            className="inline-flex items-center justify-center h-10 px-4 rounded-md bg-blue-action text-white text-sm font-bold no-underline hover:bg-blue-hover"
          >
            See availability
          </Link>
        </div>
      </div>
    </article>
  );
}
