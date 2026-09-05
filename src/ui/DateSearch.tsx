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
    "w-full bg-transparent border-0 border-b border-ink/40 px-0 py-2 font-[family-name:var(--font-body)] text-lg focus:outline-none focus:border-oxblood";

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 items-end"
    >
      <label className="flex flex-col gap-1">
        <span className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
          Arrive
        </span>
        <input
          type="date"
          name="checkIn"
          required
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className={field}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
          Depart
        </span>
        <input
          type="date"
          name="checkOut"
          required
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className={field}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
          Sleeping
        </span>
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
      <label className="flex flex-col gap-1">
        <span className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
          Place (optional)
        </span>
        <input
          type="text"
          name="place"
          placeholder="Cornwall, Ostuni…"
          value={where}
          onChange={(e) => setWhere(e.target.value)}
          className={field}
        />
      </label>
      <button
        type="submit"
        className="h-11 border border-ink bg-ink text-paper font-[family-name:var(--font-kicker)] text-xs tracking-[0.28em] uppercase hover:bg-oxblood hover:border-oxblood transition-colors"
      >
        Set the dates
      </button>
    </form>
  );
}
