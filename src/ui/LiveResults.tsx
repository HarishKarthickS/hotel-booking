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
        kicker="Waitlisted"
        title="No open seats on these nights."
        body="Every room is held, or sleeps fewer than you asked. Shift to a midweek pair, or drop a passenger."
        href="/"
        action="Back to the route list"
      />
    );
  }

  return (
    <div className="mt-2 border-2 border-navy">
      <div className="hidden sm:grid grid-cols-12 bg-navy text-seat text-[10px] tracking-[0.24em] uppercase">
        <span className="col-span-1 px-3 py-2">Flt</span>
        <span className="col-span-4 px-3 py-2">Room / station</span>
        <span className="col-span-2 px-3 py-2">Class</span>
        <span className="hidden md:block col-span-2 px-3 py-2">Open</span>
        <span className="col-span-3 px-3 py-2 text-right">Fare</span>
      </div>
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
