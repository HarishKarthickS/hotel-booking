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
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8">
      <h1 className="text-2xl font-extrabold mb-4">Search stays</h1>
      <DateSearch
        checkIn={first(params.checkIn)}
        checkOut={first(params.checkOut)}
        guests={first(params.guests)}
        place={first(params.place)}
      />

      {error ? (
        <ErrorState title="Those dates cannot be searched." body={error} />
      ) : null}

      {!query && !error ? (
        <EmptyState
          kicker="Start a search"
          title="Enter check-in, check-out, and guests."
          body="Leave destination blank to scan every house. Results show the stay total and rooms still open."
        />
      ) : null}

      {query && !error ? (
        <section className="mt-8">
          <p className="text-sm text-mute mb-1">
            {formatStayRange(query.stay)} · {query.guests}{" "}
            {query.guests === 1 ? "guest" : "guests"}
            {query.place ? ` · ${query.place}` : ""}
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
