import type {
  Booking,
  Hotel,
  InventoryNight,
  Room,
  RoomAvailability,
  SearchQuery,
  StayDates,
} from "./types";
import { eachNight, nightCount } from "./dates";
import { stayTotal } from "./pricing";

export class StayError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StayError";
  }
}

export function assertStay(stay: StayDates): void {
  const nights = nightCount(stay);
  if (nights < 1) {
    throw new StayError("Checkout has to fall after check-in.");
  }
  if (nights > 21) {
    throw new StayError("These houses only take stays of three weeks or less.");
  }
}

export function remainingForStay(
  room: Room,
  stay: StayDates,
  inventory: InventoryNight[],
  bookings: Booking[],
): number {
  const nights = eachNight(stay);
  const takenByNight = new Map<string, number>();

  for (const booking of bookings) {
    if (booking.roomId !== room.id) continue;
    if (booking.status === "cancelled") continue;
    for (const night of eachNight(booking.stay)) {
      takenByNight.set(night, (takenByNight.get(night) ?? 0) + 1);
    }
  }

  let lowest = room.stock;
  for (const night of nights) {
    const row = inventory.find(
      (item) => item.roomId === room.id && item.date === night,
    );
    const base = row?.remaining ?? room.stock;
    const taken = takenByNight.get(night) ?? 0;
    lowest = Math.min(lowest, Math.max(0, base - taken));
  }
  return lowest;
}

export function searchRooms(
  query: SearchQuery,
  hotels: Hotel[],
  rooms: Room[],
  inventory: InventoryNight[],
  bookings: Booking[],
): RoomAvailability[] {
  assertStay(query.stay);
  const guests = query.guests;
  if (guests < 1) {
    throw new StayError("Say how many people are sleeping there.");
  }

  const place = query.place?.trim().toLowerCase();
  const hotelById = new Map(hotels.map((hotel) => [hotel.id, hotel]));

  const matches: RoomAvailability[] = [];
  for (const room of rooms) {
    if (room.sleeps < guests) continue;
    const hotel = hotelById.get(room.hotelId);
    if (!hotel) continue;
    if (
      place &&
      !`${hotel.place} ${hotel.region} ${hotel.name}`
        .toLowerCase()
        .includes(place)
    ) {
      continue;
    }
    const remaining = remainingForStay(room, query.stay, inventory, bookings);
    if (remaining < 1) continue;
    matches.push({
      room,
      hotel,
      nights: nightCount(query.stay),
      total: stayTotal(room, query.stay),
      remaining,
    });
  }

  return matches.sort((a, b) => a.total - b.total);
}

export function canBook(
  room: Room,
  stay: StayDates,
  guests: number,
  inventory: InventoryNight[],
  bookings: Booking[],
): void {
  assertStay(stay);
  if (guests < 1) {
    throw new StayError("A booking needs at least one guest.");
  }
  if (guests > room.sleeps) {
    throw new StayError(
      `${room.name} sleeps ${room.sleeps}, not a party of ${guests}.`,
    );
  }
  const remaining = remainingForStay(room, stay, inventory, bookings);
  if (remaining < 1) {
    throw new StayError(
      "That room is already spoken for on one of those nights.",
    );
  }
}
