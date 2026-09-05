import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-5 sm:px-8 py-20 max-w-2xl">
      <p className="text-[10px] tracking-[0.35em] uppercase text-twa">
        Code 404
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-4xl leading-none mt-3 text-navy">
        Station not in this edition.
      </h1>
      <p className="mt-5 text-mute leading-7">
        The house or room you asked for is not on the route list. Four houses,
        eight rooms — that is the whole timetable.
      </p>
      <Link
        href="/"
        className="inline-block mt-8 text-[11px] tracking-[0.24em] uppercase text-twa"
      >
        Return to the route list
      </Link>
    </div>
  );
}
