import { notFound } from "next/navigation";
import { BookingForm } from "@/ui/BookingForm";
import { hotelById, roomById } from "@/data";
import { queryFromParams } from "@/data/search";
import { defaultStay } from "@/domain";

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
    <div className="px-5 sm:px-8 py-10 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5">
        <p className="text-[10px] tracking-[0.35em] uppercase text-twa">
          Passenger strip
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl leading-none mt-2 text-navy">
          Hold {room.name}
        </h1>
        <p className="mt-4 text-mute leading-7">
          {hotel.name}, {hotel.place}. {room.notes}
        </p>
        <p className="mt-6 stub inline-block text-[10px] tracking-[0.2em] uppercase font-[family-name:var(--font-display)] px-4 py-2">
          PAX COPY
        </p>
      </div>
      <div className="lg:col-span-7">
        <BookingForm room={room} stay={stay} guests={guests} />
      </div>
    </div>
  );
}
