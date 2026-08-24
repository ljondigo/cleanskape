import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard.jsx';

const values = [
  {
    icon: 'verified_user',
    tone: 'bg-tertiary-fixed text-tertiary',
    title: 'Unwavering Trust',
    text: 'Vetted, uniformed teams who treat every property with the security and integrity it deserves.',
  },
  {
    icon: 'science',
    tone: 'bg-secondary-fixed text-secondary',
    title: 'Sustainable Practices',
    text: 'Biodegradable agents and water-conscious landscaping techniques, so your space thrives without cost to the environment.',
  },
  {
    icon: 'precision_manufacturing',
    tone: 'bg-primary-fixed text-primary',
    title: 'Modern Equipment',
    text: 'Advanced industrial-grade tools for deeper cleans and more precise landscape architecture.',
  },
];

const stats = [
  { icon: 'verified_user', value: '500+', label: 'Estates Managed' },
  { icon: 'public', value: '3', label: 'Regional Hubs', tone: 'secondary' },
  { icon: 'compost', value: '100%', label: 'Eco-Friendly Products', tone: 'tertiary' },
  { icon: 'group', value: '24/7', label: 'On-Site Response' },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[420px] md:min-h-[520px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDLf3ubkucY5Y1iisjNvVGz7Kmh6r_-rtVELNMXhykC00FT-qKk8W0oDnnMMNxPY8TOWjx_cMfFPcYC5deeQ7dmMAWF85T_2QFzfArt7kh-eavoDouiquPsNlFmAENTUdkO3ZQ9dKN-2OqS1uXegLKXX6eiHF-ipcoTpmXFUtrSmwmD7bjTfQdyKmkK627k2yG1HsFzp2Dctvu1w70AXF7NjzqwZZpQnw-342X4KlvD7OCBG0VPfDbV8Q')" }}
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop w-full">
          <div className="max-w-2xl text-white">
            <span className="inline-block px-sm py-1 rounded-full bg-white/10 text-primary-fixed-dim font-label-md mb-md backdrop-blur-sm border border-white/20">
              About CleanSkape
            </span>
            <h1 className="font-display-lg text-[32px] md:text-display-lg leading-tight mb-md">Clean and Earth, in Equal Measure</h1>
            <p className="font-body-lg text-body-lg opacity-90">
              We're custodians of your property's health and beauty — bridging rugged landscaping with pristine
              interior hygiene across East Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-7 space-y-md">
            <h2 className="font-headline-lg text-headline-lg text-primary">Our Philosophy: Clean and Earth</h2>
            <p className="font-body-lg text-on-surface-variant leading-relaxed">
              CleanSkape was founded on a simple belief: a property's outdoor beauty and indoor hygiene shouldn't be
              handled by two different standards. We bridge the gap between rugged landscaping and pristine interior
              maintenance, targeting property owners and managers who value both curb appeal and a genuinely healthy
              living environment.
            </p>
            <p className="font-body-lg text-on-surface-variant">
              Every service we deliver aims for that "clean air" feeling — the sense of a space refreshed, like the
              air after rain or a freshly mown lawn. Reliable, high-end, and rooted in sustainability.
            </p>
          </div>
          <div className="md:col-span-5 relative min-h-[280px] rounded-xl overflow-hidden shadow-xl">
            <img
              className="absolute inset-0 w-full h-full object-cover"
              alt="CleanSkape team member with eco-friendly cleaning equipment"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH7UOdKPW-5Tu40sR0vfBFnEwzNjyW2_8K0V7mnSfWhJOI8m4Otq6Aue0oOQKWVis-ghdmv3HoWgkgVxUYN189dUN0S2GSh_L8vTvvKAvqB0KkJ32WFFzPD1q11UUJCujCXgJyQN1tfDXaSCAJjAbs4n6uIzY3AzUOaYlGiyIIDbf_tmf9i6WjWrxY2Uf4BhmGcQyQRptYoykyrehxQtBpqlq_8Yh8SosubkvuE_rU5Dmy40rDhtTbxw"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-xl bg-surface-container-low">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
          <div className="text-center mb-xl max-w-2xl mx-auto">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-sm">What We Stand For</h2>
            <p className="font-body-lg text-on-surface-variant">Three pillars guide everything we do.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {values.map((v) => (
              <div key={v.title} className="bg-surface-container-lowest p-lg rounded-xl ambient-shadow">
                <div className={`w-12 h-12 rounded-xl ${v.tone} flex items-center justify-center mb-md`}>
                  <span className="material-symbols-outlined">{v.icon}</span>
                </div>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-sm">{v.title}</h4>
                <p className="text-on-surface-variant font-body-md">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-sm">CleanSkape by the Numbers</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
          {stats.map((s) => (
            <StatCard key={s.label} icon={s.icon} value={s.value} label={s.label} iconTone={s.tone} />
          ))}
        </div>
      </section>

      {/* Regional Presence */}
      <section className="py-xl bg-inverse-surface">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
          <h2 className="font-headline-lg text-headline-lg text-primary-fixed mb-sm">Where We Operate</h2>
          <p className="font-body-lg text-surface-variant max-w-xl mb-xl">
            Headquartered in Nairobi, with operations spanning the East African Community.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {[
              ['Nairobi, Kenya', 'Regional Headquarters'],
              ['Kampala, Uganda', 'Regional Office'],
              ['Dar es Salaam, Tanzania', 'Regional Office'],
            ].map(([city, tag]) => (
              <div key={city} className="bg-white/5 border border-white/10 rounded-xl p-lg">
                <span className="material-symbols-outlined text-primary-fixed mb-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                  location_on
                </span>
                <h4 className="font-headline-md text-white">{city}</h4>
                <p className="text-surface-variant text-sm">{tag}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto text-center">
        <div className="bg-primary-container p-lg md:p-xl rounded-3xl relative overflow-hidden">
          <h2 className="font-display-lg text-[28px] md:text-display-lg text-on-primary-container mb-md relative z-10">
            Ready to Work With Us?
          </h2>
          <p className="font-body-lg text-on-primary-container/80 mb-xl max-w-xl mx-auto relative z-10">
            Reach out and let's talk about how CleanSkape can care for your property.
          </p>
          <Link to="/contact" className="relative z-10 inline-block bg-primary text-on-primary font-label-md px-xl py-md rounded-lg shadow-xl hover:bg-primary/90 transition-all active:scale-95">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
