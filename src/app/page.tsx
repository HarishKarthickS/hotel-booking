import Link from "next/link";
import { ColorPlate } from "@/ui/ColorPlate";
import { hotels } from "@/data";

export default function IssuePage() {
  return (
    <div className="px-5 sm:px-10 pb-12">
      <section className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10 items-end">
        <div className="lg:col-span-7 rise">
          <p className="font-[family-name:var(--font-kicker)] text-xs tracking-[0.35em] uppercase text-oxblood">
            Opening spread
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.8rem)] leading-[0.95] mt-2">
            August still smells like salt in Portloe.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">
            Four houses. A handful of rooms. Inventory that actually runs out.
            This is not a catalogue of infinity — if the Pilot Room is taken on a
            Friday, it is taken.
          </p>
          <Link
            href="/search"
            className="inline-block mt-6 font-[family-name:var(--font-kicker)] text-xs tracking-[0.32em] uppercase no-underline border-b border-ink pb-1"
          >
            Turn the date line
          </Link>
        </div>
        <div className="lg:col-span-5 rise" style={{ animationDelay: "120ms" }}>
          <ColorPlate
            tone="harbor"
            caption="Portloe · The Salt House · quay light, 6:40 a.m."
            className="h-72 sm:h-96"
          />
        </div>
      </section>

      <section className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink">
        {hotels.map((hotel, index) => (
          <article
            key={hotel.id}
            className="bg-[var(--paper)] p-5 min-h-52 flex flex-col justify-between rise"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <p className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
              {hotel.issue} issue · {hotel.place}
            </p>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl leading-none mt-6">
                <Link
                  href={`/search?place=${encodeURIComponent(hotel.place)}`}
                  className="no-underline hover:text-oxblood"
                >
                  {hotel.name}
                </Link>
              </h2>
              <p className="mt-3 text-[0.95rem] leading-6 text-ink-soft">
                {hotel.blurb}
              </p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
