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
    <div className="mt-8 border-2 border-navy bg-seat px-5 py-6">
      <p className="text-[10px] tracking-[0.28em] uppercase text-twa">{kicker}</p>
      <h2 className="font-[family-name:var(--font-display)] text-2xl text-navy mt-2">
        {title}
      </h2>
      <p className="mt-3 text-mute leading-7">{body}</p>
      {href && action ? (
        <Link
          href={href}
          className="inline-block mt-5 text-[11px] tracking-[0.24em] uppercase text-twa"
        >
          {action}
        </Link>
      ) : null}
    </div>
  );
}
