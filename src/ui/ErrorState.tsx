export function ErrorState({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="mt-8 bg-twa text-navy px-5 py-6">
      <p className="text-[10px] tracking-[0.28em] uppercase opacity-80">
        Irregular
      </p>
      <h2 className="font-[family-name:var(--font-display)] text-2xl mt-2">
        {title}
      </h2>
      <p className="mt-3 leading-7">{body}</p>
    </div>
  );
}
