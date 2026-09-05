import { DateSearch } from "@/ui/DateSearch";
import { EmptyState } from "@/ui/EmptyState";
import { ErrorState } from "@/ui/ErrorState";
import { LiveResults } from "@/ui/LiveResults";
import { formatStayRange } from "@/domain";
import { queryFromParams, runSearch, searchErrorMessage } from "@/data/search";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = queryFromParams(params);

  let error: string | null = null;
  if (query) {
    try {
      runSearch(query);
    } catch (caught) {
      error = searchErrorMessage(caught);
    }
  }

  return (
    <div className="px-5 sm:px-8 py-10">
      <p className="text-[10px] tracking-[0.35em] uppercase text-twa">
        Fare table
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,4vw,2.6rem)] leading-none mt-2 mb-6 text-navy">
        Look up nights like a 1970s fare grid.
      </h1>
      <DateSearch
        checkIn={first(params.checkIn)}
        checkOut={first(params.checkOut)}
        guests={first(params.guests)}
        place={first(params.place)}
      />

      {error ? (
        <ErrorState title="Those dates will not list." body={error} />
      ) : null}

      {!query && !error ? (
        <EmptyState
          kicker="Blank strip"
          title="No itinerary in the grid yet."
          body="Set depart, return, and how many passengers need a bed. Leave city blank to scan every station."
        />
      ) : null}

      {query && !error ? (
        <section className="mt-10">
          <p className="text-[11px] tracking-[0.22em] uppercase text-mute mb-3">
            {formatStayRange(query.stay)} · {query.guests} pax
          </p>
          <LiveResults query={query} />
        </section>
      ) : null}
    </div>
  );
}

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}
