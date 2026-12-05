// A photo when the admin supplied one, a warm food-coloured tile otherwise.
// The fallback keeps menus looking intentional before photos are added.
function emojiFor(name: string): string {
  const text = name.toLowerCase();
  if (text.includes("amala") || text.includes("soup") || text.includes("egusi")) return "🥣";
  if (text.includes("jollof") || text.includes("rice") || text.includes("fried")) return "🍚";
  if (text.includes("suya") || text.includes("chicken") || text.includes("meat")) return "🍢";
  if (text.includes("fish") || text.includes("pepper")) return "🐟";
  if (text.includes("pizza")) return "🍕";
  if (text.includes("burger")) return "🍔";
  if (text.includes("cake") || text.includes("chocolate")) return "🍰";
  if (text.includes("drink") || text.includes("shake") || text.includes("juice")) return "🥤";
  if (text.includes("bread") || text.includes("snack")) return "🥐";
  return "🍽️";
}

export function FoodTile({
  name,
  imageUrl,
  className = "",
}: {
  name: string;
  imageUrl: string | null;
  className?: string;
}) {
  if (imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageUrl}
        alt={name}
        loading="lazy"
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={name}
      className={`food-fallback flex items-center justify-center ${className}`}
    >
      <span className="text-5xl drop-shadow-sm" aria-hidden="true">
        {emojiFor(name)}
      </span>
    </div>
  );
}
