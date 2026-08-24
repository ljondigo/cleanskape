import LeadForm from '../components/LeadForm.jsx';

const offices = [
  { city: 'Nairobi, Kenya (HQ)', address: 'Riverside Drive, Nairobi', phone: '+254 700 000 000' },
  { city: 'Kampala, Uganda', address: 'Nakasero, Kampala', phone: '+256 700 000 000' },
  { city: 'Dar es Salaam, Tanzania', address: 'Masaki, Dar es Salaam', phone: '+255 700 000 000' },
];

export default function Contact() {
  return (
    <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-xl">
        <span className="inline-block font-label-md text-label-md text-secondary uppercase tracking-wide mb-xs">
          Get In Touch
        </span>
        <h1 className="font-headline-lg text-headline-lg text-primary mb-sm">Let's Talk About Your Property</h1>
        <p className="font-body-lg text-on-surface-variant">
          Whether it's a one-off deep clean or ongoing estate care, our team responds within one business day.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-xl items-start">
        <div className="lg:col-span-2 space-y-md">
          {offices.map((o) => (
            <div key={o.city} className="flex items-start gap-md p-md bg-surface-container-lowest rounded-xl ambient-shadow">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                location_on
              </span>
              <div>
                <h4 className="font-label-md text-primary">{o.city}</h4>
                <p className="text-body-md text-on-surface-variant">{o.address}</p>
                <p className="text-body-md text-on-surface-variant">{o.phone}</p>
              </div>
            </div>
          ))}
          <div className="flex items-start gap-md p-md bg-surface-container-lowest rounded-xl ambient-shadow">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              mail
            </span>
            <div>
              <h4 className="font-label-md text-primary">Email</h4>
              <p className="text-body-md text-on-surface-variant">info@cleanskape.africa</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <LeadForm
            formType="contact"
            title="Send Us a Message"
            description="Tell us a bit about what you need and we'll follow up with next steps."
            services={['Residential Cleaning', 'Commercial Property Care', 'Landscaping & Gardening', 'Something else']}
            serviceLabel="Service Interest"
            submitLabel="Send Message"
          />
        </div>
      </div>
    </section>
  );
}
