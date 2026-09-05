import Link from "next/link";

export function EmptyState({
  kicker,
  title,
  body,
  href,
  action,
}: {
  kicker: string;
  title: string;
  body: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="mt-8 rounded-lg bg-card px-5 py-8 ring-1 ring-line text-center sm:text-left">
      <p className="text-xs font-semibold uppercase tracking-wide text-blue">
        {kicker}
      </p>
      <h2 className="text-xl font-bold text-ink mt-2">{title}</h2>
      <p className="mt-3 text-mute leading-7">{body}</p>
      {href && action ? (
        <Link
          href={href}
          className="inline-block mt-5 text-sm font-bold text-blue-action no-underline hover:underline"
        >
          {action}
        </Link>
      ) : null}
    </div>
  );
}
