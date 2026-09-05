type PlateTone = "harbor" | "grove" | "river" | "lagoon";

const tones: Record<PlateTone, string> = {
  harbor: "bg-twa",
  grove: "bg-navy-mid",
  river: "bg-navy",
  lagoon: "bg-twa-deep",
};

export function ColorPlate({
  tone,
  caption,
  className = "",
}: {
  tone: PlateTone;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={`flex items-stretch gap-3 ${className}`}>
      <div
        className={`w-2 shrink-0 ${tones[tone]}`}
        aria-hidden
      />
      <figcaption className="self-center text-[10px] tracking-[0.22em] uppercase text-mute">
        {caption}
      </figcaption>
    </figure>
  );
}
