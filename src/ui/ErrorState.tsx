export function ErrorState({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="mt-12 max-w-xl bg-oxblood text-paper px-6 py-8">
      <p className="font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.28em] uppercase opacity-80">
        Misprint
      </p>
      <h2 className="font-[family-name:var(--font-display)] text-4xl leading-none mt-2">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-7">{body}</p>
    </div>
  );
}
