import { addDays, toIsoDay, type Booking, type InventoryNight } from "@/domain";
import { rooms } from "./rooms";

/** Seed a thin calendar so a few popular nights look scarce. */
export function seedInventory(from = new Date()): InventoryNight[] {
  const start = toIsoDay(from);
  const rows: InventoryNight[] = [];

  for (const room of rooms) {
    for (let i = 0; i < 90; i += 1) {
      const date = addDays(start, i);
      let remaining = room.stock;
      if (room.id === "salt-harbor" && i % 11 === 0) remaining = 0;
      if (room.id === "olive-court" && i % 7 === 3) remaining = 0;
      if (room.id === "kiln-harbor" && i % 5 === 1) remaining = 0;
      if (room.id === "cedar-cliff" && i % 13 === 2) remaining = 1;
      rows.push({ roomId: room.id, date, remaining });
    }
  }

  return rows;
}

export const seedBookings: Booking[] = [
  {
    id: "hold-olive-press",
    roomId: "olive-garden",
    stay: { checkIn: "2026-10-02", checkOut: "2026-10-05" },
    guests: 2,
    guest: { given: "Marta", family: "Viale" },
    email: "marta@example.com",
    status: "confirmed",
    total: 828,
    createdAt: "2026-08-14T09:12:00.000Z",
  },
];
