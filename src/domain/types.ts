export type RoomKind =
  | "attic"
  | "garden"
  | "harbor"
  | "cliff"
  | "courtyard";

export type Hotel = {
  id: string;
  name: string;
  place: string;
  region: string;
  latitude: number;
  longitude: number;
  blurb: string;
  issue: string;
};

export type Room = {
  id: string;
  hotelId: string;
  name: string;
  kind: RoomKind;
  sleeps: number;
  nightlyRate: number;
  currency: "USD";
  squareMeters: number;
  view: string;
  notes: string;
  /** Units that can be sold on any given night. */
  stock: number;
};

export type StayDates = {
  checkIn: string;
  checkOut: string;
};

export type GuestName = {
  given: string;
  family: string;
};

export type BookingStatus = "held" | "confirmed" | "cancelled";

export type Booking = {
  id: string;
  roomId: string;
  stay: StayDates;
  guests: number;
  guest: GuestName;
  email: string;
  status: BookingStatus;
  total: number;
  createdAt: string;
};

export type InventoryNight = {
  roomId: string;
  date: string;
  remaining: number;
};

export type SearchQuery = {
  stay: StayDates;
  guests: number;
  place?: string;
};

export type RoomAvailability = {
  room: Room;
  hotel: Hotel;
  nights: number;
  total: number;
  remaining: number;
};
