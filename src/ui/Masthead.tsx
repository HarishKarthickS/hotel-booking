import Link from "next/link";

export function Masthead() {
  return (
    <header className="relative z-10 bg-navy text-seat">
      <div className="tt-stripe" />
      <div className="px-5 sm:px-8 pt-4 pb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] tracking-[0.42em] uppercase text-twa">
            Effective timetable · four houses · eight rooms
          </p>
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,5vw,2.6rem)] leading-none no-underline text-twa mt-1 inline-block"
          >
            HOTEL BOOKING
          </Link>
        </div>
        <p className="text-[11px] tracking-[0.18em] uppercase text-seat/70 max-w-xs text-right">
          OAG-style nights · fares in rows · mock seats only
        </p>
      </div>
      <nav className="px-5 sm:px-8 pb-3 flex flex-wrap gap-x-6 gap-y-2 text-[11px] tracking-[0.28em] uppercase text-seat">
        <Link href="/" className="hover:text-twa">
          Routes
        </Link>
        <Link href="/search" className="hover:text-twa">
          Fare table
        </Link>
        <Link href="/stays" className="hover:text-twa">
          Held PNR
        </Link>
      </nav>
    </header>
  );
}
