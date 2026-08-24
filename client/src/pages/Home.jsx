import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import GalleryCard from '../components/GalleryCard.jsx';

const pillars = [
  {
    icon: 'verified_user',
    tone: 'bg-tertiary-fixed text-tertiary',
    title: 'Unwavering Trust',
    text: 'Vetted professional teams that prioritize security and integrity in every property we enter.',
  },
  {
    icon: 'science',
    tone: 'bg-secondary-fixed text-secondary',
    title: 'Sustainable Practices',
    text: 'Our "Rain-Fresh" methodology uses zero-toxicity products and smart irrigation to protect the East African ecosystem.',
  },
  {
    icon: 'precision_manufacturing',
    tone: 'bg-primary-fixed text-primary',
    title: 'Modern Equipment',
    text: 'We utilize advanced industrial equipment for deeper cleans and more precise landscape architecture.',
  },
];

const projects = [
  {
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAVQpsVxvZKuNbYoepphJX61zzXUpeU9SCF5lBl82JSuhCvXa1WdVveNcOiFpWHMmqbn773wXx6hkR-Y1IomGzOmhtPxmWPvMp2LZWuV_QxYXvJGqsfoRPkqTE19FZP3VvaV3YBG64pcSo5_cfbTU_8yzlAqJr_TdxNrYt8CqjP7ku2lkHMn6LgmUE06fnEk6oLC-IksE3ZpphjPJWehkduQgS-_eVNcQp7FUj_E65PMC7wF8HKMcqiw',
    eyebrow: 'Nairobi Residences',
    title: 'Lavington Luxury Estate',
  },
  {
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmDNoEqUfjQiIp6lcBv2JCG6Ion2nI1qYZkBtRqWI3M4OzCLIUmnFHEPrU6SkKTp7eaMO5drcHbjss6vtvljh0V-9PC5HUshy1-da9yGP-XPxZTUauYl_tmi1wOKxzjJexEOyttxaVpqJnozRCQLShbMb0-gOPFoKSF-1KPvaCnvEhQzoN4BrPetPfPcrUEPPHYhSSvT7FA4Q7RJtv1AJxeu7teAIZjwcNa6NqhaaYZGtz6Y3fzT_fGw',
    eyebrow: 'Commercial Space',
    title: 'CBD Sky Gardens',
  },
  {
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWrVplLjmse773akjrbRL0TEVm2Fgip6_7R59cpAX89rdZBjh3x29zsjoeHffjkmb5-dNTGv1gs4Gkh6OxnkJ7i8ZxsANyOywVtp8zHvzXQCU_AdavKophGtIwTc6G_3eJzy4qo9yPkGDBKRjiKpVvxykjmhtkOCAtQarUQIM98ycKYwVOFzgyBH9Lzl2V5vYnJdDCPCvVGh8rqcdNY05UmyPV7ipEJ0BVi2Mqw0bZ3oI9QWYKCcptKQ',
    eyebrow: 'Hospitality',
    title: 'Diani Coastal Retreat',
  },
];

export default function Home() {
  return (
    <>
      <Hero
        badge="EAST AFRICA'S TRUSTED PARTNER"
        title="Premier Property Care Across East Africa"
        subtitle="Professional Cleaning & Landscaping Services in Kenya & Beyond. We transform environments into refreshing, sustainable sanctuaries."
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuBbaH2zWwpSg5Nm5KuEymq1JnBHto38Mpmus6e7uepDq9s3USiNSN_7qQatxL-ys__COJwtv4MkD1VCrt7Lze06fBUOuxzaeWS4D9RIY9pVzpzLSqdLJidgfXIS1DgzxQG5qdsBueATXwX2OZI_aXgRu0uCKcQi3z8zySj4z2Mby-LpmIlX2pT5W0elFqbS7CQB2oM_2mm2mEQ35IN5crMrXfYS5tkNgCExufjiygosRiG7fmjQbrmjfg"
        primaryCta={{ label: 'Book a Service', href: '/contact' }}
        secondaryCta={{ label: 'Our Services', href: '#services' }}
      />

      {/* Who We Are */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-stretch">
          <div className="md:col-span-7 space-y-md">
            <h2 className="font-headline-lg text-headline-lg text-primary">Eco-Friendly Excellence in Property Care</h2>
            <p className="font-body-lg text-on-surface-variant leading-relaxed">
              CleanSkape is more than a service provider; we are custodians of your property's health and beauty.
              Operating across Kenya and the wider East African region, we blend sophisticated interior hygiene with
              rugged, beautiful landscaping.
            </p>
            <p className="font-body-lg text-on-surface-variant">
              Our approach is rooted in "Clean and Earth"—using biodegradable agents and water-conscious landscaping
              techniques to ensure your space thrives while staying sustainable.
            </p>
            <div className="grid grid-cols-2 gap-md pt-md">
              <div className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary bg-primary/10 p-base rounded-full">public</span>
                <div>
                  <h4 className="font-label-md text-primary">Regional Reach</h4>
                  <p className="text-sm text-on-surface-variant">Kenya HQ serving all of East Africa.</p>
                </div>
              </div>
              <div className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary bg-primary/10 p-base rounded-full">park</span>
                <div>
                  <h4 className="font-label-md text-primary">Eco-First</h4>
                  <p className="text-sm text-on-surface-variant">100% sustainable products & practices.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 relative min-h-[300px] rounded-xl overflow-hidden shadow-xl">
            <img
              className="absolute inset-0 w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH7UOdKPW-5Tu40sR0vfBFnEwzNjyW2_8K0V7mnSfWhJOI8m4Otq6Aue0oOQKWVis-ghdmv3HoWgkgVxUYN189dUN0S2GSh_L8vTvvKAvqB0KkJ32WFFzPD1q11UUJCujCXgJyQN1tfDXaSCAJjAbs4n6uIzY3AzUOaYlGiyIIDbf_tmf9i6WjWrxY2Uf4BhmGcQyQRptYoykyrehxQtBpqlq_8Yh8SosubkvuE_rU5Dmy40rDhtTbxw"
              alt="A CleanSkape team member cleaning a corporate lobby"
            />
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section id="services" className="py-xl bg-surface-container-low">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
          <SectionHeading
            align="center"
            title="Our Core Services"
            subtitle="Tailored solutions for residential estates and commercial hubs."
            className="mx-auto"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            <ServiceCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuD9TWP0CDFOBlFmR5aLD1fhZjnWkGFrx5ZTeoonuiLZ6PxTIahz6dY9am49O9A5h6GHy-OaEJx7Cj7rawwW5Q79BekkX3tXlLfR49MadC5P7CGv3iKbAOn5X_pOt7bOmpZm5SmsQ6aMDOgTxFmgylMZwkzOoW0lbITcaMa46GXl4N9qpI5-RwlMzYaYI3Uqn6Onk7IF2Bm2qmR0g8rzvSaJgeXSE4GdyY10S1kxSpA-Wy4RfBZws7IqnA"
              badge="Hygiene Focus"
              title="Pristine Interior Cleaning"
              titleTone="secondary"
              description={'From deep residential sanitization to large-scale commercial cleaning, we ensure every corner breathes "clean air."'}
              items={['Post-Construction Deep Clean', 'Regular Office Maintenance', 'Specialized Hospital Grade Sanitization']}
              linkLabel="Explore Cleaning Services"
              linkHref="/residential"
            />
            <ServiceCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBKUJBGFfQs8mMUYuLdG3D3vIL04788EOAqBykpXXQMeRVfqYODbkVAoEFQGoe3-gH1jRPkoonYRAzJjhhreU6ByW4XLA5k6oQYP-g8rCsKrqwyqrmol93YUuGV3hDvh98oui7ITsb8CTYMVvI2TeuxPWBtj4Z24sRB_PYJ7IohK-SjWZ30oiVHwnsXo0i9RxwVLgF2IDYH0lqnwP_2zw3haYCQl8niMc46UrMZDds5XsCr0olIXBQ9qw"
              badge="Earth Focus"
              badgeTone="primary"
              title="Master Landscaping & Garden Care"
              titleTone="primary"
              description="Sculpting the natural beauty of your outdoor spaces with rugged expertise and an artist's touch."
              items={['Custom Landscape Design', 'Irrigation & Water Conservation', 'Estate Garden Maintenance']}
              linkLabel="Explore Landscaping Services"
              linkHref="/landscaping"
            />
          </div>
        </div>
      </section>

      {/* Why CleanSkape */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-xl items-center">
          <div className="w-full md:w-1/2">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-md">Why CleanSkape?</h2>
            <p className="font-body-lg text-on-surface-variant mb-xl">
              We set the benchmark for property care in East Africa through a commitment to three core pillars.
            </p>
            <div className="space-y-lg">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-md">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${p.tone} flex items-center justify-center`}>
                    <span className="material-symbols-outlined">{p.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-body-lg font-bold text-on-surface">{p.title}</h4>
                    <p className="text-on-surface-variant">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-md">
            <div className="space-y-md">
              <div className="rounded-xl overflow-hidden h-40 md:h-48 ambient-shadow">
                <img className="w-full h-full object-cover" alt="Planting a young tree" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbHLKI6adn0IvQZ7YGUoaS5vYn-z-q3vhxsuANOawhcAMRHPzLN5qAFCvratD5UZEE_sui3BKFdGl5F17vArFQnHgTUPLJzKnGw-6RCEtw1Mj-Osv_9QcfFT-jjuhKcu92CMdcPMb_Wb3ITNzyA5aUN-mI5vEy5kBgIzmgoRSn6_Xxp_2hUe3otmEaL9_PKMr6Bbpf1mlQH6muHn60897d04BgMCVxcI_n4uoDiLElnic7MUgQftLe3w" />
              </div>
              <div className="rounded-xl overflow-hidden h-52 md:h-64 ambient-shadow">
                <img className="w-full h-full object-cover" alt="Modern office building with landscaped grounds" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLf3ubkucY5Y1iisjNvVGz7Kmh6r_-rtVELNMXhykC00FT-qKk8W0oDnnMMNxPY8TOWjx_cMfFPcYC5deeQ7dmMAWF85T_2QFzfArt7kh-eavoDouiquPsNlFmAENTUdkO3ZQ9dKN-2OqS1uXegLKXX6eiHF-ipcoTpmXFUtrSmwmD7bjTfQdyKmkK627k2yG1HsFzp2Dctvu1w70AXF7NjzqwZZpQnw-342X4KlvD7OCBG0VPfDbV8Q" />
              </div>
            </div>
            <div className="space-y-md pt-lg">
              <div className="rounded-xl overflow-hidden h-52 md:h-64 ambient-shadow">
                <img className="w-full h-full object-cover" alt="Organized cart of eco-friendly cleaning supplies" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGO7g8TJeqEBblM3lg10vtcEOtYo3DWv6kdspsmPSlxdlT7dUGl-wx5ShOJZQ7IWF30qEic2WixQhwhxOUPTwtquF54Tb8T1vGNEjuC6o_OmqdLw5udts1jM8QoVZgfd7D9tW9KK3zPHMqVH9orx1raMcny0cauCcwoYaFfhMpaxtNyqrC5OKviPb9Y9vJT82x6JQP9vDzLKQIcBVLZmOw5Ab9z-rGOHBMY9o9G7-VKN2YCAC8vWZ2YQ" />
              </div>
              <div className="rounded-xl overflow-hidden h-40 md:h-48 ambient-shadow">
                <img className="w-full h-full object-cover" alt="Minimalist apartment balcony overlooking Nairobi" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkAGyJjjWqnYY5GHjHp47U05BclAFF5JrwWgqSrk3POBcOiNky8zURIXk9W04a2yrEmGXNjndw_9jjhv7aYQ4QXEsSEspuGfRsksapku14lD76F2kLSSnEKrfJdeYDJP5F4Z7bbtyzn979_hnF2EMqW-0AAh6tx7JmtMarmRlDfPUUUB8MrHQxC7ypLp4wUoq-57LKCn61UtH0EHTo8KEFXRSbUxJMCAcfzvMyeilMDwu0EuidsMRZoA" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="py-xl bg-inverse-surface">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-xl gap-md">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary-fixed mb-sm">Recent Projects</h2>
              <p className="font-body-lg text-surface-variant max-w-xl">
                Witness the transformation of properties across Kenya into pristine environments.
              </p>
            </div>
            <button className="border-2 border-primary-fixed text-primary-fixed font-label-md px-lg py-sm rounded-lg hover:bg-primary-fixed hover:text-primary transition-all">
              View All Work
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {projects.map((p) => (
              <GalleryCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto text-center">
        <div className="bg-primary-container p-lg md:p-xl rounded-3xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary rounded-full opacity-20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary-container rounded-full opacity-20 blur-3xl" />
          <h2 className="font-display-lg text-[32px] md:text-display-lg text-on-primary-container mb-md relative z-10">
            Ready for a Property Refresh?
          </h2>
          <p className="font-body-lg text-on-primary-container/80 mb-xl max-w-xl mx-auto relative z-10">
            Join hundreds of property owners in East Africa who trust CleanSkape for sustainable, premium care.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-md relative z-10">
            <Link to="/contact" className="bg-primary text-on-primary font-label-md px-xl py-md rounded-lg shadow-xl hover:bg-primary/90 transition-all active:scale-95">
              Get a Custom Quote
            </Link>
            <Link to="/contact" className="bg-surface-container-lowest text-primary font-label-md px-xl py-md rounded-lg shadow-xl hover:bg-white transition-all active:scale-95">
              Schedule a Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
