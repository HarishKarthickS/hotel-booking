"use client";

import { useMemo } from "react";
import { searchRooms, type SearchQuery, type RoomAvailability } from "@/domain";
import { loadCatalog } from "@/data";
import { useLocalBookings } from "@/data/booking-store";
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
      <p className="mt-10 text-lg text-ink-soft">
        Nothing left for those nights. Try a Tuesday, or a smaller party.
      </p>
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
