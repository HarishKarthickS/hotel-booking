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
        kicker="No availability"
        title="No rooms match those dates."
        body="Every room is booked, or sleeps fewer guests than you asked. Try different nights or a smaller party."
        href="/"
        action="Back to stays"
      />
    );
  }

  return (
    <div className="mt-4 flex flex-col gap-3">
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
