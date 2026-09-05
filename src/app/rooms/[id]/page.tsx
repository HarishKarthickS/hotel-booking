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
    <div className="px-5 sm:px-10 py-10">
      <p className="font-[family-name:var(--font-kicker)] text-xs tracking-[0.35em] uppercase text-oxblood">
        Plate · {hotel.region}
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.6rem,7vw,6rem)] leading-[0.88] mt-2">
        {room.name}
      </h1>
      <p className="mt-3 text-xl italic text-ink-soft">
        {hotel.name}, {hotel.place}
      </p>

      <div className="mt-10 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <ColorPlate
            tone={toneByKind[room.kind]}
            caption={`${hotel.place} · ${room.view}`}
            className="h-[28rem]"
          />
        </div>
        <aside className="lg:col-span-5 flex flex-col gap-6">
          <p className="text-lg leading-8">{hotel.blurb}</p>
          <p className="text-lg leading-8 text-ink-soft">{room.notes}</p>
          <dl className="grid grid-cols-2 gap-4 font-[family-name:var(--font-kicker)] text-[12px] tracking-[0.2em] uppercase">
            <div>
              <dt className="text-folio">Sleeps</dt>
              <dd className="text-2xl tracking-normal font-[family-name:var(--font-display)] normal-case">
                {room.sleeps}
              </dd>
            </div>
            <div>
              <dt className="text-folio">Floor</dt>
              <dd className="text-2xl tracking-normal font-[family-name:var(--font-display)] normal-case">
                {room.squareMeters} m²
              </dd>
            </div>
            <div>
              <dt className="text-folio">Nightly</dt>
              <dd className="text-2xl tracking-normal font-[family-name:var(--font-display)] normal-case">
                {formatMoney(room.nightlyRate)}
              </dd>
            </div>
            <div>
              <dt className="text-folio">Keys left</dt>
              <dd className="text-2xl tracking-normal font-[family-name:var(--font-display)] normal-case">
                {remaining}
              </dd>
            </div>
          </dl>
          {stillFits ? (
            <Link
              href={bookHref}
              className="inline-flex items-center justify-center h-12 border border-ink bg-ink text-paper font-[family-name:var(--font-kicker)] text-xs tracking-[0.28em] uppercase no-underline hover:bg-oxblood hover:border-oxblood"
            >
              Hold these nights · {formatMoney(total)}
            </Link>
          ) : (
            <p className="text-oxblood text-lg">
              Not free for that stay. Shift the dates below.
            </p>
          )}
        </aside>
      </div>

      <div className="mt-14 max-w-4xl">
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
