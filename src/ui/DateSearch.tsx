"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { defaultStay } from "@/domain";

type Props = {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  place?: string;
};

export function DateSearch({ checkIn, checkOut, guests, place }: Props) {
  const router = useRouter();
  const fallback = defaultStay();
  const [from, setFrom] = useState(checkIn ?? fallback.checkIn);
  const [to, setTo] = useState(checkOut ?? fallback.checkOut);
  const [headcount, setHeadcount] = useState(guests ?? "2");
  const [where, setWhere] = useState(place ?? "");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams({
      checkIn: from,
      checkOut: to,
      guests: headcount,
    });
    if (where.trim()) params.set("place", where.trim());
    router.push(`/search?${params.toString()}`);
  }

  const field =
    "w-full bg-transparent text-ink border-0 px-0 py-1 text-sm sm:text-base font-semibold focus:outline-none";

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-lg bg-card shadow-[0_2px_16px_rgba(0,0,0,0.12)] ring-1 ring-line overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.4fr)_1fr_1fr_0.7fr_auto]">
        <label className="flex flex-col gap-0.5 px-4 py-3 border-b md:border-b-0 md:border-r border-line">
          <span className="text-xs font-semibold text-mute">Destination</span>
          <input
            type="text"
            name="place"
            placeholder="Where are you going?"
            value={where}
            onChange={(e) => setWhere(e.target.value)}
            className={field}
          />
        </label>
        <label className="flex flex-col gap-0.5 px-4 py-3 border-b md:border-b-0 md:border-r border-line">
          <span className="text-xs font-semibold text-mute">Check-in</span>
          <input
            type="date"
            name="checkIn"
            required
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className={field}
          />
        </label>
        <label className="flex flex-col gap-0.5 px-4 py-3 border-b md:border-b-0 md:border-r border-line">
          <span className="text-xs font-semibold text-mute">Check-out</span>
          <input
            type="date"
            name="checkOut"
            required
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className={field}
          />
        </label>
        <label className="flex flex-col gap-0.5 px-4 py-3 border-b md:border-b-0 md:border-r border-line">
          <span className="text-xs font-semibold text-mute">Guests</span>
          <input
            type="number"
            min={1}
            max={6}
            name="guests"
            required
            value={headcount}
            onChange={(e) => setHeadcount(e.target.value)}
            className={field}
          />
        </label>
        <button
          type="submit"
          className="m-2 md:m-1.5 h-12 md:h-auto md:min-h-[3.25rem] px-8 rounded-md bg-blue-action text-white text-base font-bold hover:bg-blue-hover"
        >
          Search
        </button>
      </div>
    </form>
  );
}
