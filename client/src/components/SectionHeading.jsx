export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', className = '' }) {
  return (
    <div className={`${align === 'center' ? 'text-center mx-auto' : ''} max-w-2xl mb-xl ${className}`}>
      {eyebrow && (
        <span className="inline-block font-label-md text-label-md text-secondary uppercase tracking-wide mb-xs">
          {eyebrow}
        </span>
      )}
      <h2 className="font-headline-lg text-headline-lg text-primary mb-sm">{title}</h2>
      {subtitle && <p className="font-body-lg text-body-lg text-on-surface-variant">{subtitle}</p>}
    </div>
  );
}
