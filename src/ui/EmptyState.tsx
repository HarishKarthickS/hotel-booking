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
    <div className="mt-12 max-w-xl border-t border-ink pt-8">
      <p className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase text-folio">
        {kicker}
      </p>
      <h2 className="font-[family-name:var(--font-display)] text-4xl leading-none mt-2">
        {title}
      </h2>
      <p className="mt-4 text-lg text-ink-soft">{body}</p>
      {href && action ? (
        <Link
          href={href}
          className="inline-block mt-6 font-[family-name:var(--font-kicker)] text-xs tracking-[0.28em] uppercase"
        >
          {action}
        </Link>
      ) : null}
    </div>
  );
}
