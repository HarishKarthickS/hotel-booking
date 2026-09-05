type PlateTone = "harbor" | "grove" | "river" | "lagoon";

const tones: Record<PlateTone, string> = {
  harbor: "from-[#8a4a32] via-[#c47a4a] to-[#31463a]",
  grove: "from-[#d9c4a0] via-[#8a9a62] to-[#3d4a32]",
  river: "from-[#4a5c52] via-[#7a8c6a] to-[#1c241c]",
  lagoon: "from-[#2a3c48] via-[#5a7a78] to-[#c4a070]",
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
    <figure className={`plate ${className}`}>
      <div
        className={`h-full min-h-48 w-full bg-linear-to-br ${tones[tone]}`}
        aria-hidden
      />
      <figcaption className="absolute bottom-3 left-3 right-3 z-10 font-[family-name:var(--font-kicker)] text-[11px] tracking-[0.22em] uppercase text-[#f1e4cf]">
        {caption}
      </figcaption>
    </figure>
  );
}
