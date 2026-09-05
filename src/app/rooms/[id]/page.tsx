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
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8">
      <p className="text-sm text-mute">
        {hotel.region} · {hotel.place}
      </p>
      <h1 className="text-[clamp(1.6rem,4vw,2.25rem)] font-extrabold mt-1">
        {room.name}
      </h1>
      <p className="mt-1 text-mute">
        {hotel.name} · sleeps {room.sleeps}
      </p>

      <div className="mt-6 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-lg bg-card ring-1 ring-line overflow-hidden">
          <ColorPlate
            tone={toneByKind[room.kind]}
            caption={`${hotel.place} · ${room.view}`}
            className="h-56 sm:h-72"
          />
          <div className="p-5">
            <p className="leading-7">{hotel.blurb}</p>
            <p className="mt-4 leading-7 text-mute">{room.notes}</p>
          </div>
        </div>
        <aside className="lg:col-span-4 h-fit rounded-lg bg-card ring-1 ring-line shadow-sm p-5">
          <p className="text-xs text-mute">Nightly from</p>
          <p className="text-2xl font-extrabold">{formatMoney(room.nightlyRate)}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-mute">Size</dt>
              <dd>{room.squareMeters} m²</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">Sleeps</dt>
              <dd>{room.sleeps}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">Rooms left</dt>
              <dd>{remaining}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-2 font-semibold">
              <dt>Stay total</dt>
              <dd>{formatMoney(total)}</dd>
            </div>
          </dl>
          {stillFits ? (
            <Link
              href={bookHref}
              className="mt-4 flex items-center justify-center h-12 rounded-md bg-blue-action text-white font-bold no-underline hover:bg-blue-hover"
            >
              Reserve
            </Link>
          ) : (
            <p className="mt-4 text-sm text-mute">
              Not available for this stay. Change dates below.
            </p>
          )}
        </aside>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-bold mb-3">Change dates</h2>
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
