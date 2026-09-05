type PlateTone = "harbor" | "grove" | "river" | "lagoon";

const tones: Record<PlateTone, string> = {
  harbor: "from-[#3a7ca5] to-[#1d4e6e]",
  grove: "from-[#5a8f6d] to-[#2f5c42]",
  river: "from-[#6b7c8a] to-[#3d4a55]",
  lagoon: "from-[#6a8ea8] to-[#35556c]",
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
    <figure
      className={`relative overflow-hidden rounded-md bg-gradient-to-br ${tones[tone]} ${className}`}
    >
      <figcaption className="absolute inset-x-0 bottom-0 px-3 py-2 text-xs font-medium text-white/90 bg-gradient-to-t from-black/45 to-transparent">
        {caption}
      </figcaption>
    </figure>
  );
}
