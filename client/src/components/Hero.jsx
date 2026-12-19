import WaveDivider from './WaveDivider.jsx';

export default function Hero({
  badge,
  title,
  subtitle,
  image,
  primaryCta,
  secondaryCta,
  minHeight = 'min-h-[640px] md:min-h-[760px]',
  waveClass = 'text-white',
}) {
  return (
    <section className={`relative ${minHeight} flex items-center overflow-hidden`}>
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('${image}')` }}
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop w-full">
        <div className="max-w-2xl text-white">
          {badge && (
            <span className="inline-block px-sm py-1 rounded-full bg-white/10 text-primary-fixed-dim font-label-md mb-md backdrop-blur-sm border border-white/20">
              {badge}
            </span>
          )}
          <h1 className="font-display-lg text-[32px] md:text-display-lg leading-tight mb-md">{title}</h1>
          {subtitle && (
            <p className="font-body-lg text-body-lg mb-lg opacity-90">{subtitle}</p>
          )}
          <div className="flex flex-wrap gap-md">
            {primaryCta && (
              <a
                href={primaryCta.href}
                className="bg-brand-teal text-primary px-lg py-md rounded-lg font-label-md font-bold flex items-center gap-xs hover:bg-brand-tealLight transition-colors"
              >
                {primaryCta.label}
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </a>
            )}
            {secondaryCta && (
              <a
                href={secondaryCta.href}
                className="border border-white/50 text-white px-lg py-md rounded-lg font-label-md hover:bg-white hover:text-primary transition-colors"
              >
                {secondaryCta.label}
              </a>
            )}
          </div>
        </div>
      </div>
      <WaveDivider className={waveClass} />
    </section>
  );
}
