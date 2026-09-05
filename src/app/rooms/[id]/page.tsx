import Link from "next/link";
import { notFound } from "next/navigation";
import { ColorPlate } from "@/ui/ColorPlate";
import { DateSearch } from "@/ui/DateSearch";
import { hotelById, loadCatalog, roomById } from "@/data";
import { queryFromParams } from "@/data/search";
import {
  defaultStay,
  formatMoney,
  remainingForStay,
  stayTotal,
} from "@/domain";

const toneByKind = {
  attic: "lagoon",
  garden: "grove",
  harbor: "harbor",
  cliff: "river",
  courtyard: "grove",
} as const;

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function RoomPage({ params, searchParams }: Props) {
  const { id } = await params;
  const queryParams = await searchParams;
  const room = roomById(id);
  if (!room) notFound();
  const hotel = hotelById(room.hotelId);
  if (!hotel) notFound();

  const query = queryFromParams(queryParams);
  const stay = query?.stay ?? defaultStay();
  const guests = query?.guests ?? 2;
  const catalog = loadCatalog();
  const remaining = remainingForStay(
    room,
    stay,
    catalog.inventory,
    catalog.bookings,
  );
  const total = stayTotal(room, stay);
  const stillFits = remaining > 0 && guests <= room.sleeps;

  const bookHref = `/book/${room.id}?checkIn=${stay.checkIn}&checkOut=${stay.checkOut}&guests=${guests}`;

  return (
    <div className="px-5 sm:px-8 py-10">
      <p className="text-[10px] tracking-[0.35em] uppercase text-twa">
        Fare detail · {hotel.region}
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,5vw,3.2rem)] leading-none mt-2 text-navy">
        {room.name}
      </h1>
      <p className="mt-2 text-mute uppercase tracking-wide text-sm">
        {hotel.name} · {hotel.place}
      </p>

      <div className="mt-8 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 border-2 border-navy bg-seat p-5">
          <ColorPlate
            tone={toneByKind[room.kind]}
            caption={`${hotel.place} · ${room.view}`}
            className="h-10 mb-5"
          />
          <p className="leading-7">{hotel.blurb}</p>
          <p className="mt-4 leading-7 text-mute">{room.notes}</p>
        </div>
        <aside className="lg:col-span-5 border-2 border-navy">
          <dl className="divide-y divide-navy-line">
            <div className="grid grid-cols-2 px-4 py-3">
              <dt className="text-[10px] tracking-[0.22em] uppercase text-mute">Sleeps</dt>
              <dd className="font-[family-name:var(--font-display)] text-twa text-right">
                {room.sleeps}
              </dd>
            </div>
            <div className="grid grid-cols-2 px-4 py-3">
              <dt className="text-[10px] tracking-[0.22em] uppercase text-mute">Floor</dt>
              <dd className="font-[family-name:var(--font-display)] text-twa text-right">
                {room.squareMeters} m²
              </dd>
            </div>
            <div className="grid grid-cols-2 px-4 py-3">
              <dt className="text-[10px] tracking-[0.22em] uppercase text-mute">Nightly</dt>
              <dd className="font-[family-name:var(--font-display)] text-twa text-right">
                {formatMoney(room.nightlyRate)}
              </dd>
            </div>
            <div className="grid grid-cols-2 px-4 py-3">
              <dt className="text-[10px] tracking-[0.22em] uppercase text-mute">Open seats</dt>
              <dd className="font-[family-name:var(--font-display)] text-twa text-right">
                {remaining}
              </dd>
            </div>
          </dl>
          {stillFits ? (
            <Link
              href={bookHref}
              className="flex items-center justify-center h-12 bg-twa text-navy font-[family-name:var(--font-display)] text-sm no-underline hover:bg-navy hover:text-twa"
            >
              HOLD · {formatMoney(total)}
            </Link>
          ) : (
            <p className="px-4 py-4 text-twa-deep">
              Closed for that stay. Shift the grid below.
            </p>
          )}
        </aside>
      </div>

      <div className="mt-12">
        <DateSearch
          checkIn={stay.checkIn}
          checkOut={stay.checkOut}
          guests={String(guests)}
          place={hotel.place}
        />
      </div>
    </div>
  );
}
