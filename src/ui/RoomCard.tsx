import Link from "next/link";
import type { RoomAvailability, StayDates } from "@/domain";
import { formatMoney } from "@/domain";
import { ColorPlate } from "./ColorPlate";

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
    <article className="grid md:grid-cols-12 gap-0 border-b border-ink py-8">
      <div className="md:col-span-5">
        <ColorPlate
          tone={toneByKind[item.room.kind]}
          caption={`${item.hotel.place} · ${item.room.view}`}
          className="h-56 md:h-full min-h-56"
        />
      </div>
      <div className="md:col-span-7 md:pl-8 pt-5 md:pt-0 flex flex-col justify-between">
        <div>
          <p className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
            {item.hotel.name} · sleeps {item.room.sleeps} · {item.room.squareMeters} m²
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl leading-none mt-2">
            <Link href={href} className="no-underline hover:text-oxblood">
              {item.room.name}
            </Link>
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-7 text-ink-soft">
            {item.room.notes} Looks onto {item.room.view}.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <p className="text-sm text-ink-soft">
            {item.remaining === 1
              ? "Last key for these nights."
              : `${item.remaining} keys still on the hook.`}
          </p>
          <div className="text-right">
            <p className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.24em] uppercase text-folio">
              {item.nights} nights
            </p>
            <p className="font-[family-name:var(--font-display)] text-3xl leading-none">
              {formatMoney(item.total)}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
