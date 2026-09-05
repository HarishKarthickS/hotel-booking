import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-20">
      <p className="text-sm font-semibold text-blue">Page not found</p>
      <h1 className="text-3xl font-extrabold mt-2 leading-tight">
        That stay is not in the catalog.
      </h1>
      <p className="mt-5 text-mute leading-7">
        The house or room you asked for is not listed. There are four houses and
        eight rooms in this demo.
      </p>
      <Link
        href="/"
        className="inline-block mt-8 text-sm font-bold text-blue-action no-underline hover:underline"
      >
        Back to stays
      </Link>
    </div>
  );
}
