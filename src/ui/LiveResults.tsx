"use client";

import { useMemo } from "react";
import { searchRooms, type SearchQuery, type RoomAvailability } from "@/domain";
import { loadCatalog } from "@/data";
import { useLocalBookings } from "@/data/booking-store";
import { EmptyState } from "@/ui/EmptyState";
import { RoomCard } from "@/ui/RoomCard";

export function LiveResults({ query }: { query: SearchQuery }) {
  const catalog = useMemo(() => loadCatalog(), []);
  const { bookings } = useLocalBookings();
  const results: RoomAvailability[] = useMemo(() => {
    return searchRooms(
      query,
      catalog.hotels,
      catalog.rooms,
      catalog.inventory,
      [...catalog.bookings, ...bookings],
    );
  }, [bookings, catalog, query]);

  if (results.length === 0) {
    return (
      <EmptyState
        kicker="Sold through"
        title="Every key is already out."
        body="These nights are spoken for, or the rooms sleep fewer people than you asked. Try a midweek arrival, or drop a guest."
        href="/"
        action="Read the houses again"
      />
    );
  }

  return (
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
  );
}
