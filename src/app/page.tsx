import Link from "next/link";
import { ColorPlate } from "@/ui/ColorPlate";
import { DateSearch } from "@/ui/DateSearch";
import { hotels } from "@/data";

const toneCycle = ["harbor", "grove", "river", "lagoon"] as const;

export default function IssuePage() {
  return (
    <div>
      <section className="bg-blue pb-10 pt-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h1 className="text-white text-[clamp(1.6rem,3.5vw,2.25rem)] font-extrabold leading-tight max-w-2xl">
            Find stays for your dates
          </h1>
          <p className="mt-2 text-white/80 max-w-xl text-sm sm:text-base">
            Search four houses and eight rooms. Inventory is mock — rooms still
            run out.
          </p>
          <div className="mt-6">
            <DateSearch />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-14">
        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-bold">Places to stay</h2>
            <Link
              href="/search"
              className="text-sm font-bold text-blue-action no-underline hover:underline"
            >
              Search all rooms
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hotels.map((hotel, index) => (
              <Link
                key={hotel.id}
                href={`/search?place=${encodeURIComponent(hotel.place)}`}
                className="group rounded-lg bg-card ring-1 ring-line overflow-hidden no-underline shadow-sm hover:shadow-md transition-shadow lift"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ColorPlate
                  tone={toneCycle[index % toneCycle.length]}
                  caption={hotel.place}
                  className="h-36"
                />
                <div className="p-4">
                  <h3 className="font-bold text-ink group-hover:text-blue">
                    {hotel.name}
                  </h3>
                  <p className="mt-1 text-sm text-mute">{hotel.region}</p>
                  <p className="mt-2 text-sm text-mute line-clamp-3">
                    {hotel.blurb}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
