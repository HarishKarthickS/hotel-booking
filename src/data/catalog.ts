import type { Booking, Hotel, InventoryNight, Room } from "@/domain";
import { hotels } from "./hotels";
import { rooms } from "./rooms";
import { seedBookings, seedInventory } from "./inventory";

export type Catalog = {
  hotels: Hotel[];
  rooms: Room[];
  inventory: InventoryNight[];
  bookings: Booking[];
};

export function loadCatalog(): Catalog {
  return {
    hotels,
    rooms,
    inventory: seedInventory(),
    bookings: [...seedBookings],
  };
}

export function hotelById(id: string): Hotel | undefined {
  return hotels.find((hotel) => hotel.id === id);
}

export function roomById(id: string): Room | undefined {
  return rooms.find((room) => room.id === id);
}
