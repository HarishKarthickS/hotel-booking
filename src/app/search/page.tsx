import { DateSearch } from "@/ui/DateSearch";
import { formatStayRange } from "@/domain";
import { queryFromParams, runSearch, searchErrorMessage } from "@/data/search";
import { formatMoney } from "@/domain";
import Link from "next/link";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = queryFromParams(params);

  let error: string | null = null;
  let results = query ? [] : null;
  if (query) {
    try {
      results = runSearch(query);
    } catch (caught) {
      error = searchErrorMessage(caught);
      results = [];
    }
  }

  return (
    <div className="px-5 sm:px-10 py-10">
      <p className="font-[family-name:var(--font-kicker)] text-xs tracking-[0.35em] uppercase text-oxblood">
        Date line
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.2rem,5vw,4rem)] leading-none mt-2 mb-8">
        Pick nights the way you pick a train.
      </h1>
      <DateSearch
        checkIn={first(params.checkIn)}
        checkOut={first(params.checkOut)}
        guests={first(params.guests)}
        place={first(params.place)}
      />

      {error ? (
        <p className="mt-10 text-oxblood text-lg">{error}</p>
      ) : null}

      {query && results && !error ? (
        <section className="mt-12">
          <p className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
            {formatStayRange(query.stay)} · {query.guests} sleeping ·{" "}
            {results.length} rooms left
          </p>
          <ol className="mt-4 divide-y divide-rule">
            {results.map((item) => (
              <li key={item.room.id} className="py-4 flex flex-wrap justify-between gap-3">
                <div>
                  <p className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.24em] uppercase text-folio">
                    {item.hotel.place}
                  </p>
                  <Link
                    href={`/rooms/${item.room.id}?checkIn=${query.stay.checkIn}&checkOut=${query.stay.checkOut}&guests=${query.guests}`}
                    className="font-[family-name:var(--font-display)] text-3xl"
                  >
                    {item.room.name}
                  </Link>
                  <p className="text-ink-soft">
                    {item.hotel.name} · {item.nights} nights
                  </p>
                </div>
                <p className="font-[family-name:var(--font-kicker)] text-xl tracking-wide">
                  {formatMoney(item.total)}
                </p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </div>
  );
}

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}
