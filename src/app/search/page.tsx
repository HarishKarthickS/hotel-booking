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
        <ErrorState title="Those dates will not set." body={error} />
      ) : null}

      {!query && !error ? (
        <EmptyState
          kicker="Unset"
          title="No nights on the page yet."
          body="Choose arrival, departure, and how many people need a bed. Leave place blank to look at every house in the issue."
        />
      ) : null}

      {query && !error ? (
        <section className="mt-12">
          <p className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
            {formatStayRange(query.stay)} · {query.guests} sleeping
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
