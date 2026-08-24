export default function ServiceCard({ image, badge, badgeTone = 'secondary', icon, title, titleTone = 'secondary', description, items = [], linkLabel, linkHref = '#' }) {
  const badgeClass =
    badgeTone === 'primary'
      ? 'bg-primary-container text-on-primary-container'
      : 'bg-secondary-container text-on-secondary-container';
  const titleClass = titleTone === 'primary' ? 'text-primary' : 'text-secondary';
  const iconClass = titleTone === 'primary' ? 'text-primary' : 'text-secondary';
  const linkClass = titleTone === 'primary' ? 'text-primary' : 'text-secondary';

  return (
    <div className="group relative bg-surface-container-lowest rounded-xl overflow-hidden ambient-shadow hover-lift">
      <div className="h-56 md:h-64 relative overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={image}
          alt={title}
        />
        {badge && (
          <div className={`absolute top-md left-md ${badgeClass} px-sm py-xs rounded-full font-label-md`}>
            {badge}
          </div>
        )}
      </div>
      <div className="p-lg">
        {icon && (
          <span className={`material-symbols-outlined ${iconClass} bg-primary/10 p-base rounded-full mb-md inline-block`}>
            {icon}
          </span>
        )}
        <h3 className={`font-headline-md text-headline-md ${titleClass} mb-sm`}>{title}</h3>
        <p className="font-body-md text-on-surface-variant mb-md">{description}</p>
        {items.length > 0 && (
          <ul className="space-y-sm mb-lg">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-sm font-label-md text-on-surface">
                <span className={`material-symbols-outlined ${iconClass} text-base`}>check_circle</span>
                {item}
              </li>
            ))}
          </ul>
        )}
        {linkLabel && (
          <a className={`${linkClass} font-bold flex items-center gap-xs hover:underline underline-offset-4 transition-all`} href={linkHref}>
            {linkLabel}
            <span className="material-symbols-outlined">chevron_right</span>
          </a>
        )}
      </div>
    </div>
  );
}
