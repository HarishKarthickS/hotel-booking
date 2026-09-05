import Link from "next/link";

export function Masthead() {
  return (
    <header className="relative z-10 px-5 pt-6 pb-3 sm:px-10">
      <div className="flex items-end justify-between gap-4 text-[11px] uppercase tracking-[0.28em] text-folio font-[family-name:var(--font-kicker)]">
        <span>Vol. IV · No. 09</span>
        <span className="hidden sm:inline">Printed for travellers who still pack a book</span>
        <span>$12 · Shore Issue</span>
      </div>
      <div className="masthead-rule mt-3 mb-2" />
      <div className="flex flex-col items-center text-center">
        <p className="font-[family-name:var(--font-kicker)] text-xs tracking-[0.42em] uppercase text-oxblood">
          Independent rooms · four houses
        </p>
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-[clamp(3.2rem,12vw,8.2rem)] leading-[0.82] tracking-[-0.03em] no-underline mt-1"
        >
          Hotel Booking
        </Link>
        <p className="mt-2 max-w-xl text-[0.95rem] italic text-ink-soft">
          Dates first. Then a room that still has a window worth sitting in.
        </p>
      </div>
      <nav className="double-rule mt-5 pt-3 flex flex-wrap justify-center gap-x-8 gap-y-2 font-[family-name:var(--font-kicker)] text-[12px] tracking-[0.32em] uppercase">
        <Link href="/">The issue</Link>
        <Link href="/search">Search nights</Link>
        <Link href="/stays">Held stays</Link>
      </nav>
    </header>
  );
}
