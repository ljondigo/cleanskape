import Hero from '../components/Hero.jsx';
import LeadForm from '../components/LeadForm.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';

const services = [
  {
    icon: 'clean_hands',
    title: 'Deep Cleaning',
    description: 'A comprehensive top-to-bottom scrub of every surface and hidden corner.',
    items: ['Sanitizing surfaces', 'Appliance interiors'],
  },
  {
    icon: 'texture',
    title: 'Carpet & Upholstery',
    description: 'Advanced steam cleaning to remove allergens and stubborn stains from fibers.',
    items: ['Steam extraction', 'Fabric protection'],
  },
  {
    icon: 'grid_view',
    title: 'Window Cleaning',
    description: 'Streak-free finishes for all glass surfaces, including tracks and screens.',
    items: ['Interior & Exterior', 'Track vacuuming'],
  },
  {
    icon: 'construction',
    title: 'Post-Construction',
    description: 'Removing fine dust and debris after renovations to make your home livable.',
    items: ['Dust mitigation', 'Debris removal'],
  },
];

const testimonials = [
  {
    quote: "Klean Compound transformed my home. After the post-renovation cleaning, there wasn't a speck of dust left anywhere. Highly recommended!",
    name: 'Sarah Jenkins',
    role: 'Nairobi Resident',
  },
  {
    quote: "The best carpet cleaning service I've ever used. They managed to get out stains that I thought were permanent. Exceptional attention to detail.",
    name: 'David Mburu',
    role: 'Estate Manager',
  },
  {
    quote: 'Reliable, professional, and thorough. I book a deep clean every three months and the results are consistently perfect.',
    name: 'Linda Achieng',
    role: 'Homeowner',
  },
];

export default function Residential() {
  return (
    <>
      <Hero
        badge="Premium Property Care"
        title={<>Expert Home <span className="text-secondary-fixed-dim">Cleaning Services</span></>}
        subtitle="Experience the luxury of a pristine home. Our professional team brings eco-friendly precision to every corner of your living space."
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuBw5iwA36laJjEOiEGQvJeN6FJGzsA6oO0CSie8efdJYK41HksycRhkUtlC24HzpjaR4di8KVOtn5C0VvbD2pbw7FHOaEC34f6eKUbOacCqTCnatEdSUZNlj44xIATWEkFK4N7s_qMTEOdM_SKSVY2-OmCIw98zBWNPu_fdDyrdpcUG5h1SqxGaNCiv7vY3ZBXHxVI4SgsXGS_z7JNrTiT9lv33I6D1P_H1l9VW_RXwlbO9SEvnNMTQkQ"
        primaryCta={{ label: 'Get a Free Quote', href: '#booking' }}
        secondaryCta={{ label: 'Our Process', href: '#services' }}
        minHeight="min-h-[560px] md:min-h-[680px]"
      />

      {/* Services Grid */}
      <section id="services" className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
        <div className="text-center mb-xl max-w-2xl mx-auto">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-sm">Our Specialist Services</h2>
          <p className="font-body-md text-on-surface-variant">
            Tailored cleaning solutions for every need, from seasonal deep cleans to post-renovation care.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {services.map((s) => (
            <div key={s.title} className="group bg-surface-container-lowest rounded-xl p-md ambient-shadow hover:translate-y-[-8px] transition-all duration-300">
              <div className="w-12 h-12 bg-secondary-fixed rounded-lg flex items-center justify-center mb-md text-on-secondary-fixed">
                <span className="material-symbols-outlined">{s.icon}</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-xs">{s.title}</h3>
              <p className="text-on-surface-variant font-body-md mb-md">{s.description}</p>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-xs text-body-md text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary scale-75">water_drop</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Widget & Info */}
      <section id="booking" className="py-xl bg-surface-container-low">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-md">Book Your Professional Clean in Seconds</h2>
            <p className="font-body-lg text-on-surface-variant mb-lg">
              Select your service, choose a date that works for you, and let our verified professionals handle the
              rest. We use 100% biodegradable cleaning agents.
            </p>
            <div className="space-y-sm">
              <div className="flex items-start gap-md p-sm bg-surface-container-lowest rounded-xl shadow-sm">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <div>
                  <h4 className="font-label-md text-primary">Fully Insured & Bonded</h4>
                  <p className="text-body-md text-on-surface-variant">Your property is in safe, professional hands.</p>
                </div>
              </div>
              <div className="flex items-start gap-md p-sm bg-surface-container-lowest rounded-xl shadow-sm">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                <div>
                  <h4 className="font-label-md text-primary">Eco-Friendly Standards</h4>
                  <p className="text-body-md text-on-surface-variant">Safe for pets, children, and the environment.</p>
                </div>
              </div>
            </div>
          </div>
          <LeadForm
            formType="booking"
            title="Schedule Your Service"
            services={['Deep Cleaning', 'Carpet & Upholstery', 'Window Cleaning', 'Post-Construction']}
            submitLabel="Check Availability"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-sm">What Our Clients Say</h2>
          <div className="flex justify-center gap-xs text-secondary mb-md">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mb-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
        <div className="bg-primary rounded-2xl p-lg md:p-[64px] border-b-4 border-brand-teal text-center text-on-primary overflow-hidden relative">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}
          />
          <div className="relative z-10">
            <h2 className="font-display-lg text-[32px] md:text-display-lg mb-md">Ready for a Cleaner Home?</h2>
            <p className="font-body-lg mb-lg opacity-90 max-w-xl mx-auto">
              Join hundreds of satisfied homeowners across the city who trust Klean Compound for their property care.
            </p>
            <a
              href="#booking"
              className="inline-block bg-brand-teal text-primary font-bold px-xl py-md rounded-lg font-headline-md hover:bg-brand-tealLight transition-colors"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
