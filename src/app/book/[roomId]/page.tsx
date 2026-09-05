import { BookingForm } from "@/ui/BookingForm";
import { hotelById, roomById } from "@/data";
import { queryFromParams } from "@/data/search";
import { defaultStay } from "@/domain";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ roomId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function BookPage({ params, searchParams }: Props) {
  const { roomId } = await params;
  const queryParams = await searchParams;
  const room = roomById(roomId);
  if (!room) notFound();
  const hotel = hotelById(room.hotelId);
  if (!hotel) notFound();
  const query = queryFromParams(queryParams);
  const stay = query?.stay ?? defaultStay();
  const guests = query?.guests ?? 2;

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5">
        <p className="text-sm font-semibold text-blue">Confirm your stay</p>
        <h1 className="text-3xl font-extrabold mt-2 leading-tight">
          {room.name}
        </h1>
        <p className="mt-4 text-mute leading-7">
          {hotel.name}, {hotel.place}. {room.notes}
        </p>
      </div>
      <div className="lg:col-span-7">
        <BookingForm room={room} stay={stay} guests={guests} />
      </div>
    </div>
  );
}
