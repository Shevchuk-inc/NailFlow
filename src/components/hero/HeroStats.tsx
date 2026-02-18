type StatItem = { term: string; description: string };

const HERO_STATS: StatItem[] = [
  { term: "Локація студії", description: "Святопетрівське, вул. Теплична 48" },
  { term: "Формат запису", description: "за попереднім записом у зручний для вас час" },
];

export function HeroStats() {
  return (
    <dl className="mt-2 grid max-w-md grid-cols-1 gap-3 text-xs text-neutral-600 sm:grid-cols-2 sm:gap-4 sm:text-sm">
      {HERO_STATS.map(({ term, description }) => (
        <div key={term}>
          <dt className="font-medium text-neutral-900">{term}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  );
}
