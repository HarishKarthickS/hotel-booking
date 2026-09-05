import { DateSearch } from "@/ui/DateSearch";
import { RoomCard } from "@/ui/RoomCard";
import { formatStayRange } from "@/domain";
import { queryFromParams, runSearch, searchErrorMessage } from "@/data/search";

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
          <div className="mt-2">
            {results.map((item) => (
              <RoomCard
                key={item.room.id}
                item={item}
                stay={query.stay}
                guests={query.guests}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}
