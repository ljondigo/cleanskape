import { Link } from 'react-router-dom';
import WaveDivider from '../components/WaveDivider.jsx';

const transformations = [
  {
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWrVplLjmse773akjrbRL0TEVm2Fgip6_7R59cpAX89rdZBjh3x29zsjoeHffjkmb5-dNTGv1gs4Gkh6OxnkJ7i8ZxsANyOywVtp8zHvzXQCU_AdavKophGtIwTc6G_3eJzy4qo9yPkGDBKRjiKpVvxykjmhtkOCAtQarUQIM98ycKYwVOFzgyBH9Lzl2V5vYnJdDCPCvVGh8rqcdNY05UmyPV7ipEJ0BVi2Mqw0bZ3oI9QWYKCcptKQ',
    tag: 'Karen Residence',
    title: 'Coastal Tropical Theme',
  },
  {
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaGs1QgJwcmRKP1BE_P6IPu0jMekwcLu9mJAE4jOAKtlYo12-Yvb_W1QUYCE22kbgEqImP9Un3dYqbS5uWrHgXazyHN6pEWVff9XODtOhvEpc_1q-7n3fIJoP0hU8iymJK_K0vjp4BNXzfVytKrIXPJB1c-qdepvHyNWVv1jy3OSyCM-LaIELCBv-fBF3pt4FSJ1XoAvMiwT0cziQ-nvg01jXvq4i4en1B5ySlARsGkIcckageg-P0yA',
    tag: 'Nairobi Business Park',
    title: 'Modern Commercial Lawn',
  },
];

export default function Landscaping() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[560px] md:min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBKUJBGFfQs8mMUYuLdG3D3vIL04788EOAqBykpXXQMeRVfqYODbkVAoEFQGoe3-gH1jRPkoonYRAzJjhhreU6ByW4XLA5k6oQYP-g8rCsKrqwyqrmol93YUuGV3hDvh98oui7ITsb8CTYMVvI2TeuxPWBtj4Z24sRB_PYJ7IohK-SjWZ30oiVHwnsXo0i9RxwVLgF2IDYH0lqnwP_2zw3haYCQl8niMc46UrMZDds5XsCr0olIXBQ9qw')" }}
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>
        <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto w-full">
          <div className="max-w-2xl space-y-md">
            <span className="inline-block px-sm py-xs bg-white/10 text-primary-fixed-dim border border-white/20 rounded-full font-label-md uppercase tracking-widest text-xs">
              Premium Garden Care
            </span>
            <h1 className="font-display-lg text-[32px] md:text-[64px] leading-tight text-white">
              Innovative Landscaping & Garden Design
            </h1>
            <p className="font-body-lg text-white/90 md:max-w-lg">
              Transforming Kenyan outdoor spaces into serene, sustainable sanctuaries with expert design and precision
              maintenance.
            </p>
            <div className="flex flex-wrap gap-md pt-sm">
              <a href="#contact" className="bg-brand-teal text-primary font-bold px-lg py-md rounded-lg font-label-md transition-colors hover:bg-brand-tealLight active:scale-95 flex items-center gap-base">
                Get a Landscaping Quote
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
              <a href="#gallery" className="border border-white/50 text-white px-lg py-md rounded-lg font-label-md transition-colors hover:bg-white hover:text-primary flex items-center gap-base">
                View Portfolio
              </a>
            </div>
          </div>
        </div>
        <WaveDivider className="text-white" />
      </section>

      {/* Services Bento */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
        <div className="text-center mb-lg">
          <h2 className="font-headline-lg text-headline-lg text-primary">Tailored Property Care</h2>
          <p className="font-body-md text-on-surface-variant mt-base">Blending aesthetic curb appeal with ecological health.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Garden Maintenance */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl ambient-card-shadow bg-surface-container-lowest transition-all hover:-translate-y-1">
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 p-lg flex flex-col justify-between">
                <div>
                  <span className="material-symbols-outlined text-primary text-[40px]">home_and_garden</span>
                  <h3 className="font-headline-md text-headline-md text-primary mt-sm">Garden Maintenance</h3>
                  <p className="font-body-md text-on-surface-variant mt-sm">
                    Year-round scheduled care focusing on soil health, seasonal pruning, and weed control to keep your
                    garden in peak condition.
                  </p>
                </div>
                <ul className="mt-md space-y-xs text-primary font-medium">
                  {['Seasonal Pruning', 'Organic Fertilization', 'Irrigation Management'].map((i) => (
                    <li key={i} className="flex items-center gap-xs">
                      <span className="material-symbols-outlined text-[18px]">check_circle</span> {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:w-1/2 min-h-[240px] md:min-h-[300px]">
                <img
                  className="w-full h-full object-cover"
                  alt="Gardener pruning ornamental shrubs"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRK-F94OgBJYdmJPHhrPU53zmRVGKeIsltyyWvdreUVSvcQr1uJILxPixruH85-ncfAPT7HT55XDYOnAO9pe63CKSjOtgz2DFcN9O89H5m4MYdYnxs2bACZAy3qd_3srTfVvKO89XsVJYEVwp7YvY8mjEdbFeGXEJZre0MybwpIhVpPxWYyt9DqojEayDSH-qMCkRk7zldyokCtxpKiAsIscEMdRbcxpoX6J_DU90MDHhneZd9VFRvFg"
                />
              </div>
            </div>
          </div>

          {/* Landscape Design */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl ambient-card-shadow bg-surface-container-lowest p-lg transition-all hover:-translate-y-1">
            <div className="h-full flex flex-col">
              <span className="material-symbols-outlined text-primary text-[40px]">architecture</span>
              <h3 className="font-headline-md text-headline-md text-primary mt-sm">Landscape Design</h3>
              <p className="font-body-md text-on-surface-variant mt-sm">
                Conceptualizing bespoke layouts that harmonize modern architecture with local Kenyan flora.
              </p>
              <div className="mt-auto pt-lg">
                <img
                  className="rounded-xl w-full h-48 object-cover mb-md shadow-sm"
                  alt="3D landscape architectural rendering"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuALdhancWLacbf8-VKxAwNsTC36PLDPy0oDWeFT_VV0nEZCt0oVa3ggS0a7vi18Pvybk99gEpR9FHIbcIEq9unAdhLteK4j0jcxfUjIypBxDNrs30V2zNXT2G9LLF9eCqqbqxgv3Th-WAhAykXohqu5eW0KjCkoAgZT5tppI7KX9MTUNNQxkY8bLqLLxsBx9D0BZgfrsB3sDa3eoSYS8W0aRBcJ4mi5e_h3w_nys8wQT2jvDt8M333kuw"
                />
                <a className="text-primary font-bold flex items-center gap-base group" href="#contact">
                  Learn More <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>

          {/* Lawn Care */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl ambient-card-shadow bg-surface-container-lowest p-lg transition-all hover:-translate-y-1">
            <span className="material-symbols-outlined text-primary text-[40px]">grass</span>
            <h3 className="font-headline-md text-headline-md text-primary mt-sm">Lawn Care</h3>
            <p className="font-body-md text-on-surface-variant mt-sm">
              Specialized treatment for Kikuyu and Bermuda grasses, including aeration, top-dressing, and mowing.
            </p>
            <div className="mt-md">
              <img
                className="rounded-xl w-full h-40 object-cover opacity-90"
                alt="Manicured emerald lawn"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH2fk9nbc6s-duA9MNqC2Agr3nvEe0JBQ1ZHPvSDz1XPHZ-QqVWtvxDwSKR9hPbrOG9f40YARd4Y0CuQdpmXR0_f1KJZ7UiO5MXMSGzIprwIifb8KzNwP7AfbP86mhYL4lMDeyzQT5Ta_lCXyFbHQyJqilFygkTku-rXGB3Us9fJpzZUMuzYQbFW2lv8BOkFDYulW_yFzr2RU4ddqPTCb5XjkBb4nTlsAQYRBXz8dk_1-lBpbLMW-n9w"
              />
            </div>
          </div>

          {/* Tree Surgery */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl ambient-card-shadow bg-surface-container-lowest transition-all hover:-translate-y-1">
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-2/5 min-h-[240px] md:min-h-[300px]">
                <img
                  className="w-full h-full object-cover"
                  alt="Arborist pruning a tree"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTg8tEf6q_stI02n3VfW2l6yrNJsAl7P5RdHBnFyVGB2iIalxcJaOVS1Yq1lTkRgrUwd4UkD02Zva24-Lz294zMPnAwHhEZgiPgb9rbzePXrSfT8Zp9w69kP2zA96Hl99YCbLnoX-5BXFPHeuxd5eGAiXK3_nhvlOutJd0WQinIIH6BNiWlWSpX3dSR2ty47hyaoGQurzwhBmNUoDWkYSmO8Fyg-FmS2F2NMIhieLb1vCarBlFg0LYTw"
                />
              </div>
              <div className="md:w-3/5 p-lg flex flex-col justify-center">
                <span className="material-symbols-outlined text-primary text-[40px]">nature_people</span>
                <h3 className="font-headline-md text-headline-md text-primary mt-sm">Tree Surgery</h3>
                <p className="font-body-md text-on-surface-variant mt-sm">
                  Expert arboriculture services including precision pruning, stump removal, and health assessments for
                  heritage trees across East Africa.
                </p>
                <div className="mt-lg flex gap-md">
                  {[['15+', 'Years Exp.'], ['Certified', 'Arborists'], ['Secure', 'Insured']].map(([v, l]) => (
                    <div key={l} className="bg-surface-container-high/50 p-base rounded-lg text-center flex-1">
                      <div className="font-bold text-primary">{v}</div>
                      <div className="text-[10px] uppercase text-on-surface-variant">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Gallery */}
      <section id="gallery" className="py-xl bg-surface-container-low overflow-hidden">
        <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-md mb-lg">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary">Before & After Transformations</h2>
              <p className="font-body-md text-on-surface-variant mt-base">Real results from properties across Kenya.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            {transformations.map((t) => (
              <div key={t.title} className="relative group cursor-pointer">
                <div className="relative h-[320px] md:h-[400px] rounded-xl overflow-hidden ambient-card-shadow">
                  <img className="w-full h-full object-cover" alt={t.title} src={t.image} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent flex items-end p-lg">
                    <div>
                      <span className="text-white font-label-md bg-brand-teal !text-primary px-sm py-xs rounded-full text-xs">{t.tag}</span>
                      <h4 className="text-white font-headline-md mt-xs">{t.title}</h4>
                    </div>
                  </div>
                  <div className="absolute top-md left-md bg-white/90 backdrop-blur-sm px-sm py-xs rounded shadow text-[10px] font-bold uppercase tracking-widest text-primary">
                    After Klean Compound Care
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="py-xl px-margin-mobile md:px-margin-desktop">
        <div className="max-w-7xl mx-auto bg-primary rounded-2xl p-lg md:p-xl relative overflow-hidden border-b-4 border-brand-teal">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[200px] md:text-[300px] -mr-32 -mt-16" style={{ fontVariationSettings: "'FILL' 1" }}>
              eco
            </span>
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-lg">
            <div className="text-center md:text-left max-w-xl">
              <h2 className="font-display-lg text-on-primary text-[28px] md:text-[48px]">Ready to revitalize your outdoor space?</h2>
              <p className="font-body-lg text-white/80 mt-md">Schedule a free on-site consultation with our expert landscape designers today.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-md">
              <Link to="/contact" className="bg-brand-teal text-primary font-bold px-lg py-md rounded-lg font-label-md text-lg transition-colors hover:bg-brand-tealLight active:scale-95">
                Get a Landscaping Quote
              </Link>
              <Link to="/about" className="text-white border border-white/50 px-lg py-md rounded-lg font-label-md text-lg transition-colors hover:bg-white hover:text-primary">
                Our Process
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
