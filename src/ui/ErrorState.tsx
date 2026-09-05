export function ErrorState({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="mt-8 rounded-lg bg-card px-5 py-6 ring-1 ring-line">
      <p className="text-xs font-semibold uppercase tracking-wide text-blue">
        Something went wrong
      </p>
      <h2 className="text-xl font-bold mt-2">{title}</h2>
      <p className="mt-3 leading-7 text-mute">{body}</p>
    </div>
  );
}
