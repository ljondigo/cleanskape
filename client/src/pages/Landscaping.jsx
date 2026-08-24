import { Link } from 'react-router-dom';

const transformations = [
  {
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCFtYhWlPx1ppoU_kSUBDHMhKkajgnGdgsLoVxhvnua4NSdrb3iGvXC1shBCyCeRsIvBdPb-yihamvHZcclZ4MalWI0CVK3Zc8Fqfj1IRSVUaTml8p2MCSi4BVNmz4FgyajvdJlk8klaWzIvXVwu3C3kaDKUJ8UcupxBJNkRfnYfS2me_ZFv4wzBKXmt2fp3c9WRny3R5ssq4VnywuF33VZn6qHGZvTcZUUpsXmAr-Rc9QAy2_85_89w',
    tag: 'Karen Residence',
    title: 'Coastal Tropical Theme',
  },
  {
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcSnCbQY3-tZo_s8p7wPUIGWncTl4E7pbQjsVy9vvsemKCWeW62Mg-bVLbrj06usMqVHdWy7LUaRlE_MrXpo7XlWikeUEXwDtsCR2jNV36_FHfwU0REeRK2a9EjnJynddBgbKLOvO1tzicpbhURVezG4wPk8uHLrlIfTYPhCAtWvi56EX6kp3mpfI5e6jB_IA3MJy0Eh7UjuGjhY8xMmhPtJu_7YN459Ss9MiF-BTXa6ENSzYKgJyuDg',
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
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCAqgJCAE7ACmzaHROP8LqHPMlj2EfjLYiCb7BJpjuRG9d-6Av0W_5lmnupKXpnqkSu4NkcUKySMYm3_OkC_K5znsBAVsQZ_Ko5Lowf2PapJZ41Olo0kM65pa0Y27Mzrfgl1NwNKntsvW7mVZ9sBTPGrbZWLygT-mSj61q2Z1KhkG478cyejzlH0jil4wpVfWzLfClo1wx77I3JhwEWTPwQpksdWiFq5o1fYFug8gXmCb46h-gBVSJ5Cw')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
        </div>
        <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto w-full">
          <div className="max-w-2xl space-y-md">
            <span className="inline-block px-sm py-xs bg-primary-fixed text-on-primary-fixed rounded-full font-label-md uppercase tracking-widest text-xs">
              Premium Garden Care
            </span>
            <h1 className="font-display-lg text-[32px] md:text-[64px] leading-tight text-primary">
              Innovative Landscaping & Garden Design
            </h1>
            <p className="font-body-lg text-on-surface-variant md:max-w-lg">
              Transforming Kenyan outdoor spaces into serene, sustainable sanctuaries with expert design and precision
              maintenance.
            </p>
            <div className="flex flex-wrap gap-md pt-sm">
              <a href="#contact" className="bg-primary text-on-primary px-lg py-md rounded-xl font-label-md transition-all hover:scale-[1.02] active:scale-95 shadow-lg flex items-center gap-base">
                Get a Landscaping Quote
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
              <a href="#gallery" className="border-2 border-secondary text-secondary bg-transparent px-lg py-md rounded-xl font-label-md transition-all hover:bg-secondary/5 flex items-center gap-base">
                View Portfolio
              </a>
            </div>
          </div>
        </div>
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
                <div className="relative h-[320px] md:h-[400px] rounded-xl overflow-hidden shadow-lg">
                  <img className="w-full h-full object-cover" alt={t.title} src={t.image} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-lg">
                    <div>
                      <span className="text-white font-label-md bg-primary-container px-sm py-xs rounded-full text-xs">{t.tag}</span>
                      <h4 className="text-white font-headline-md mt-xs">{t.title}</h4>
                    </div>
                  </div>
                  <div className="absolute top-md left-md bg-white/90 backdrop-blur-sm px-sm py-xs rounded shadow text-[10px] font-bold uppercase tracking-widest text-primary">
                    After CleanSkape Care
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="py-xl px-margin-mobile md:px-margin-desktop">
        <div className="max-w-7xl mx-auto bg-primary rounded-3xl p-lg md:p-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[200px] md:text-[300px] -mr-32 -mt-16" style={{ fontVariationSettings: "'FILL' 1" }}>
              eco
            </span>
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-lg">
            <div className="text-center md:text-left max-w-xl">
              <h2 className="font-display-lg text-on-primary text-[28px] md:text-[48px]">Ready to revitalize your outdoor space?</h2>
              <p className="font-body-lg text-primary-fixed mt-md">Schedule a free on-site consultation with our expert landscape designers today.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-md">
              <Link to="/contact" className="bg-primary-fixed text-on-primary-fixed px-lg py-md rounded-xl font-label-md text-lg transition-all hover:scale-105 active:scale-95 shadow-lg">
                Get a Landscaping Quote
              </Link>
              <Link to="/about" className="bg-white/10 text-white border border-white/20 px-lg py-md rounded-xl font-label-md text-lg backdrop-blur-md transition-all hover:bg-white/20">
                Our Process
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
