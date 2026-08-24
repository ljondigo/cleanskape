export default function StatCard({ icon, iconTone = 'primary', value, label }) {
  const toneClass = { primary: 'text-primary', secondary: 'text-secondary', tertiary: 'text-tertiary' }[iconTone];

  return (
    <div className="p-lg bg-surface-container-lowest rounded-xl ambient-card-shadow text-center">
      <span className={`material-symbols-outlined ${toneClass} text-4xl mb-sm`} style={{ fontVariationSettings: "'FILL' 1" }}>
        {icon}
      </span>
      <h4 className="font-headline-md text-headline-md mb-xs">{value}</h4>
      <p className="font-label-md text-on-surface-variant">{label}</p>
    </div>
  );
}
