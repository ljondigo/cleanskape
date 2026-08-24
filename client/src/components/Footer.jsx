import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full rounded-t-xl bg-inverse-surface mt-xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-xl max-w-7xl mx-auto w-full">
        <div className="col-span-1">
          <div className="flex items-center gap-sm mb-md">
            <span className="material-symbols-outlined text-primary-fixed text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              eco
            </span>
            <span className="font-headline-md text-headline-md text-primary-fixed">CleanSkape</span>
          </div>
          <p className="text-surface-variant font-body-md">
            Leading property maintenance across Kenya, Tanzania, and Uganda.
          </p>
        </div>

        <div>
          <h5 className="text-primary-fixed font-bold mb-md">Quick Links</h5>
          <ul className="space-y-sm">
            <li><Link className="text-surface-variant hover:text-primary-fixed transition-colors hover:underline underline-offset-4" to="/residential">Residential Services</Link></li>
            <li><Link className="text-surface-variant hover:text-primary-fixed transition-colors hover:underline underline-offset-4" to="/landscaping">Landscaping Works</Link></li>
            <li><Link className="text-surface-variant hover:text-primary-fixed transition-colors hover:underline underline-offset-4" to="/commercial">Commercial Care</Link></li>
            <li><Link className="text-surface-variant hover:text-primary-fixed transition-colors hover:underline underline-offset-4" to="/about">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-primary-fixed font-bold mb-md">Contact Us</h5>
          <ul className="space-y-sm text-surface-variant">
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-sm">mail</span> info@cleanskape.africa</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-sm">call</span> +254 700 000 000</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-sm">location_on</span> Riverside Drive, Nairobi</li>
          </ul>
        </div>

        <div>
          <h5 className="text-primary-fixed font-bold mb-md">Connect</h5>
          <div className="flex gap-md">
            <a className="w-10 h-10 rounded-full bg-surface-variant/10 flex items-center justify-center hover:bg-primary-fixed transition-colors" href="#" aria-label="Website">
              <span className="material-symbols-outlined text-white">public</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-surface-variant/10 flex items-center justify-center hover:bg-primary-fixed transition-colors" href="#" aria-label="Community">
              <span className="material-symbols-outlined text-white">groups</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-outline/10 max-w-7xl mx-auto py-md px-margin-mobile md:px-margin-desktop text-center text-surface-variant/60 font-body-md">
        © {new Date().getFullYear()} CleanSkape Property Care. All rights reserved. East Africa Operations.
      </div>
    </footer>
  );
}
