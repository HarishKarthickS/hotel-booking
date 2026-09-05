import Link from "next/link";
import { ColorPlate } from "@/ui/ColorPlate";
import { hotels } from "@/data";

const toneCycle = ["harbor", "grove", "river", "lagoon"] as const;

export default function IssuePage() {
  return (
    <div className="px-5 sm:px-8 pb-12">
      <section className="mt-8 grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 lift">
          <p className="text-[10px] tracking-[0.35em] uppercase text-twa">
            Worldwide hotel fares · pocket edition
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,4.5vw,3.2rem)] leading-none mt-2 text-navy">
            Four stations. Seats that actually fill.
          </h1>
          <p className="mt-4 max-w-xl text-mute leading-7">
            Read the route list, then price nights in a fare table. If the Pilot
            Room is taken on a Friday, it is taken.
          </p>
          <Link
            href="/search"
            className="inline-block mt-6 bg-twa text-navy px-4 py-2 font-[family-name:var(--font-display)] text-sm no-underline hover:bg-navy hover:text-twa"
          >
            OPEN FARE TABLE
          </Link>
        </div>
        <div className="lg:col-span-4 lift border-2 border-navy bg-seat p-4" style={{ animationDelay: "80ms" }}>
          <p className="text-[10px] tracking-[0.28em] uppercase text-twa mb-3">
            Livery index
          </p>
          <ColorPlate tone="harbor" caption="Harbor · TWA orange" className="h-8" />
          <ColorPlate tone="grove" caption="Garden · navy mid" className="h-8 mt-2" />
          <ColorPlate tone="river" caption="Cliff · midnight navy" className="h-8 mt-2" />
          <ColorPlate tone="lagoon" caption="Attic · deep orange" className="h-8 mt-2" />
        </div>
      </section>

      <section className="mt-12 border-2 border-navy">
        <div className="grid grid-cols-12 bg-navy text-seat text-[10px] tracking-[0.24em] uppercase">
          <span className="col-span-2 px-3 py-2">Code</span>
          <span className="col-span-4 px-3 py-2">House</span>
          <span className="col-span-3 px-3 py-2 hidden sm:block">Station</span>
          <span className="col-span-6 sm:col-span-3 px-3 py-2">Notes</span>
        </div>
        {hotels.map((hotel, index) => (
          <article
            key={hotel.id}
            className="grid grid-cols-12 border-t border-navy-line bg-sheet even:bg-seat lift"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <p className="col-span-2 px-3 py-4 font-[family-name:var(--font-display)] text-twa text-sm">
              {hotel.issue.slice(0, 3).toUpperCase()}
            </p>
            <h2 className="col-span-4 px-3 py-4 text-lg font-semibold leading-tight">
              <Link
                href={`/search?place=${encodeURIComponent(hotel.place)}`}
                className="no-underline hover:text-twa"
              >
                {hotel.name}
              </Link>
            </h2>
            <p className="hidden sm:block col-span-3 px-3 py-4 text-sm uppercase tracking-wide text-mute">
              {hotel.place}
            </p>
            <p className="col-span-6 sm:col-span-3 px-3 py-4 text-sm text-mute">
              {hotel.blurb}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
