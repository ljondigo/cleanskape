import Hero from '../components/Hero.jsx';
import LeadForm from '../components/LeadForm.jsx';

const regions = ['Nairobi, Kenya HQ', 'Kampala, Uganda', 'Dar es Salaam, TZ', 'Kigali, Rwanda'];

export default function Commercial() {
  return (
    <>
      <Hero
        waveClass="text-surface-container-low"
        badge="PREMIUM FACILITY SOLUTIONS"
        title="Comprehensive Commercial Property Care"
        subtitle="Elevating East Africa's corporate environments through meticulous interior sanitation and sustainable exterior landscaping. We define the standard for regional excellence."
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuCaGs1QgJwcmRKP1BE_P6IPu0jMekwcLu9mJAE4jOAKtlYo12-Yvb_W1QUYCE22kbgEqImP9Un3dYqbS5uWrHgXazyHN6pEWVff9XODtOhvEpc_1q-7n3fIJoP0hU8iymJK_K0vjp4BNXzfVytKrIXPJB1c-qdepvHyNWVv1jy3OSyCM-LaIELCBv-fBF3pt4FSJ1XoAvMiwT0cziQ-nvg01jXvq4i4en1B5ySlARsGkIcckageg-P0yA"
        primaryCta={{ label: 'Inquire Now', href: '#proposal' }}
        secondaryCta={{ label: 'View Portfolios', href: '#services' }}
        minHeight="min-h-[560px] md:min-h-[700px]"
      />

      {/* Regional Presence */}
      <section className="bg-surface-container-low py-xl">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-xl items-center">
            <div>
              <h3 className="font-headline-lg text-headline-lg text-primary mb-md">Serving East Africa</h3>
              <p className="font-body-md text-on-surface-variant mb-lg">
                Our logistical network spans the heart of the East African Community. From the tech hubs of Kenya to
                the industrial centers of Tanzania and Uganda, we provide consistent, high-standard maintenance
                regardless of geography.
              </p>
              <div className="grid grid-cols-2 gap-md">
                {regions.map((r) => (
                  <div key={r} className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                      location_on
                    </span>
                    <span className="font-label-md">{r}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl overflow-hidden h-64 md:h-96 ambient-card-shadow">
              <img
                className="w-full h-full object-cover"
                alt="Map of East Africa regional network"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAVQpsVxvZKuNbYoepphJX61zzXUpeU9SCF5lBl82JSuhCvXa1WdVveNcOiFpWHMmqbn773wXx6hkR-Y1IomGzOmhtPxmWPvMp2LZWuV_QxYXvJGqsfoRPkqTE19FZP3VvaV3YBG64pcSo5_cfbTU_8yzlAqJr_TdxNrYt8CqjP7ku2lkHMn6LgmUE06fnEk6oLC-IksE3ZpphjPJWehkduQgS-_eVNcQp7FUj_E65PMC7wF8HKMcqiw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section id="services" className="py-xl">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
          <div className="text-center mb-xl max-w-xl mx-auto">
            <h3 className="font-headline-lg text-headline-lg text-primary">Specialized Commercial Services</h3>
            <p className="font-body-md text-on-surface-variant mt-base">
              Engineered for large-scale operations and high-traffic corporate environments.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {/* Office Cleaning */}
            <div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-lowest ambient-card-shadow flex flex-col md:flex-row min-h-[340px] md:min-h-[400px]">
              <div className="md:w-1/2 h-56 md:h-auto overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Cleaning team sanitizing a modern open-plan office"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDBCuly-3-u1QfLJyFhiNeCp3964GGjjamVdNTJf2ZdPt1tmUWeb7kmRzmm33FcGBDyyBDwtiQjqppSsIlTkmeMJsqjN6OANMoArIv0HHUAZDrZtMyEg5BudUwBfoFxYTlkDNGej9oxd1cWJxSJRfmk0lEGNzvZg4A1CosBVo_8A1HBnmy8tE7-gWaWw828QhtyV8oNI7qgK1HDEGIP-LkoU-8XDOTt_8REuJYBC_a0aNWdHIO-2eP-w"
                />
              </div>
              <div className="md:w-1/2 p-lg flex flex-col justify-center">
                <span className="text-primary font-label-md mb-xs">HYGIENE</span>
                <h4 className="font-headline-md text-headline-md mb-sm">Office Cleaning</h4>
                <p className="font-body-md text-on-surface-variant mb-md">
                  Daily maintenance and deep-cleaning protocols for Grade A office spaces and corporate headquarters.
                </p>
                <ul className="space-y-2">
                  {['High-touch point disinfection', 'Eco-friendly solvent usage', 'HEPA-filter vacuuming'].map((i) => (
                    <li key={i} className="flex items-center gap-xs text-sm">
                      <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span> {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Industrial Sanitation */}
            <div className="md:col-span-4 group bg-surface-container-high rounded-xl p-lg ambient-card-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-primary-container rounded-lg flex items-center justify-center mb-md">
                  <span className="material-symbols-outlined text-on-primary-container">science</span>
                </div>
                <h4 className="font-headline-md text-headline-md mb-sm">Industrial Sanitation</h4>
                <p className="font-body-md text-on-surface-variant">
                  Specialized protocols for warehouses, factories, and cold storage facilities.
                </p>
              </div>
              <a href="#proposal" className="text-primary font-bold flex items-center gap-xs mt-lg group-hover:gap-md transition-all">
                Learn More <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>

            {/* Commercial Landscaping */}
            <div className="md:col-span-4 group relative overflow-hidden rounded-xl bg-primary text-on-primary p-lg ambient-card-shadow flex flex-col justify-between">
              <div className="relative z-10">
                <h4 className="font-headline-md text-headline-md mb-sm">Commercial Landscaping</h4>
                <p className="text-on-primary-container opacity-90">
                  First impressions start at the perimeter. Design and upkeep for corporate campuses.
                </p>
              </div>
              <div className="absolute bottom-0 right-0 opacity-20 transform translate-y-1/4 translate-x-1/4 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-[160px] md:text-[200px]">park</span>
              </div>
              <a href="/landscaping" className="relative z-10 bg-on-primary-container text-primary px-md py-xs rounded-lg font-label-md w-fit mt-lg">
                Case Studies
              </a>
            </div>

            {/* Facilities Management */}
            <div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-lowest ambient-card-shadow flex flex-col md:flex-row-reverse min-h-[340px] md:min-h-[400px]">
              <div className="md:w-1/2 h-56 md:h-auto overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Facilities management control room"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVGQh-bWjONItEaEUuB0MnVSG4w3FsEyWMLrn0cPkpkGLKQxRWJeghKU4CRWnBJILEOrfzrEwKLAEhkA1eiphymYgxrW-xJxrZXw7-XJXghVRSCqfXk2cCkWkQ-djRa3l9tCfFknLtHj0ThfSlXiX7h_E2BL-rftj_1JiJ_OD4VgMk6QmfJYi0AIGPfu5veLfsZxfsna3jlnn8idmdUAvl7vjhOiDHFNIcpqHye-D2N6moIcuJodJFkQ"
                />
              </div>
              <div className="md:w-1/2 p-lg flex flex-col justify-center">
                <span className="text-secondary font-label-md mb-xs">STRATEGY</span>
                <h4 className="font-headline-md text-headline-md mb-sm">Facilities Management</h4>
                <p className="font-body-md text-on-surface-variant mb-md">
                  Integrated oversight of all hard and soft services to ensure operational continuity.
                </p>
                <div className="flex gap-md">
                  <div className="text-center p-md bg-surface-container rounded-xl flex-1">
                    <div className="text-primary font-bold text-headline-md">24/7</div>
                    <div className="text-xs font-label-md">Support</div>
                  </div>
                  <div className="text-center p-md bg-surface-container rounded-xl flex-1">
                    <div className="text-primary font-bold text-headline-md">100%</div>
                    <div className="text-xs font-label-md">Audit Trail</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Request Proposal */}
      <section id="proposal" className="py-xl bg-surface">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[900px] mx-auto">
          <div className="bg-surface-container-lowest rounded-2xl p-lg md:p-[64px] shadow-lg border border-outline-variant">
            <LeadForm
              formType="inquiry"
              title="Request a Corporate Proposal"
              description="Our accounts managers will provide a tailored site assessment and quotation within 48 hours."
              services={['Integrated Facilities Management', 'Office Cleaning Contract', 'Commercial Landscaping', 'Industrial Sanitation']}
              serviceLabel="Service Category"
              regions={['Kenya (HQ)', 'Uganda', 'Tanzania', 'Rwanda']}
              submitLabel="Send Inquiry"
            />
          </div>
        </div>
      </section>
    </>
  );
}
