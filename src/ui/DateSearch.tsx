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
    "w-full bg-seat text-navy border-0 px-3 py-2 font-[family-name:var(--font-body)] text-base focus:outline-none focus:ring-2 focus:ring-twa";

  return (
    <form onSubmit={onSubmit} className="overflow-x-auto">
      <div className="min-w-[44rem] border-2 border-navy bg-navy text-seat">
        <div className="grid grid-cols-5 text-[10px] tracking-[0.28em] uppercase bg-twa text-navy font-semibold">
          <span className="px-3 py-2 border-r border-navy">Depart</span>
          <span className="px-3 py-2 border-r border-navy">Return</span>
          <span className="px-3 py-2 border-r border-navy">Pax</span>
          <span className="px-3 py-2 border-r border-navy">City</span>
          <span className="px-3 py-2">Look up</span>
        </div>
        <div className="grid grid-cols-5 bg-sheet">
          <label className="border-r border-navy px-1 py-1">
            <span className="sr-only">Depart</span>
            <input
              type="date"
              name="checkIn"
              required
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className={field}
            />
          </label>
          <label className="border-r border-navy px-1 py-1">
            <span className="sr-only">Return</span>
            <input
              type="date"
              name="checkOut"
              required
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className={field}
            />
          </label>
          <label className="border-r border-navy px-1 py-1">
            <span className="sr-only">Passengers</span>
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
          <label className="border-r border-navy px-1 py-1">
            <span className="sr-only">City</span>
            <input
              type="text"
              name="place"
              placeholder="Cornwall…"
              value={where}
              onChange={(e) => setWhere(e.target.value)}
              className={field}
            />
          </label>
          <button
            type="submit"
            className="h-full min-h-11 bg-navy text-twa font-[family-name:var(--font-display)] text-sm tracking-wide hover:bg-twa hover:text-navy"
          >
            LIST
          </button>
        </div>
      </div>
    </form>
  );
}
