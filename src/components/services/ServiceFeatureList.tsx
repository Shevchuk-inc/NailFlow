const SERVICE_FEATURES = [
  "Використання одноразових витратних матеріалів",
  "Повна дезінфекція та стерилізація інструментів",
  "Підбір довжини та форми, комфортної саме вам",
  "Рекомендації по догляду вдома після процедури",
];

export function ServiceFeatureList() {
  return (
    <ul className="space-y-3 text-xs text-neutral-600 sm:text-sm">
      {SERVICE_FEATURES.map((feature) => (
        <li key={feature}>• {feature}</li>
      ))}
    </ul>
  );
}
