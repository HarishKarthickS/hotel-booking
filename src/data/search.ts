import { searchRooms, StayError, type SearchQuery } from "@/domain";
import { loadCatalog } from "@/data";

export function queryFromParams(
  params: Record<string, string | string[] | undefined>,
): SearchQuery | null {
  const checkIn = first(params.checkIn);
  const checkOut = first(params.checkOut);
  const guests = Number(first(params.guests) ?? "0");
  const place = first(params.place);
  if (!checkIn || !checkOut || !guests) return null;
  return {
    stay: { checkIn, checkOut },
    guests,
    place: place || undefined,
  };
}

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export function runSearch(query: SearchQuery) {
  const catalog = loadCatalog();
  return searchRooms(
    query,
    catalog.hotels,
    catalog.rooms,
    catalog.inventory,
    catalog.bookings,
  );
}

export function searchErrorMessage(error: unknown): string {
  if (error instanceof StayError) return error.message;
  if (error instanceof Error) return error.message;
  return "The dates would not set. Try a shorter stay.";
}
