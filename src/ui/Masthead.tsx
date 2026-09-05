import Link from "next/link";

export function Masthead() {
  return (
    <header className="relative z-10 bg-blue text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="text-lg sm:text-xl font-bold tracking-tight no-underline"
        >
          Hotel Booking
        </Link>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-white/90">
          <Link href="/" className="hover:text-white no-underline">
            Stays
          </Link>
          <Link href="/search" className="hover:text-white no-underline">
            Search
          </Link>
          <Link href="/stays" className="hover:text-white no-underline">
            Bookings
          </Link>
        </nav>
      </div>
    </header>
  );
}
