import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-5 sm:px-10 py-20 max-w-2xl">
      <p className="font-[family-name:var(--font-kicker)] text-xs tracking-[0.35em] uppercase text-oxblood">
        Page 404
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-6xl leading-none mt-3">
        This folio was never bound.
      </h1>
      <p className="mt-5 text-lg text-ink-soft">
        The house or room you asked for is not in this issue. Four houses,
        eight rooms — that is the whole print run.
      </p>
      <Link
        href="/"
        className="inline-block mt-8 font-[family-name:var(--font-kicker)] text-xs tracking-[0.28em] uppercase"
      >
        Return to the opening spread
      </Link>
    </div>
  );
}
