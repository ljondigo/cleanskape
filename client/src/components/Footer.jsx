import { Link } from 'react-router-dom';
import WaveDivider from './WaveDivider.jsx';

const footerLink =
  'text-inverse-on-surface/75 hover:text-brand-tealLight transition-colors';

export default function Footer() {
  return (
    <footer className="relative w-full bg-inverse-surface mt-xl">
      <WaveDivider className="text-primary" position="absolute bottom-[calc(100%-1px)] left-0" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-xl max-w-7xl mx-auto w-full">
        <div className="col-span-1">
          <img src="/brand/logo-horizontal-light.svg" alt="Klean Compound" className="h-10 w-auto mb-md" />
          <p className="text-inverse-on-surface/75 font-body-md">
            Cleaning, landscaping and compound maintenance for homes, estates and businesses across Kenya,
            Tanzania, and Uganda.
          </p>
        </div>

        <div>
          <h5 className="text-brand-tealLight font-bold mb-md">Quick Links</h5>
          <ul className="space-y-sm">
            <li><Link className={footerLink} to="/residential">Residential Services</Link></li>
            <li><Link className={footerLink} to="/landscaping">Landscaping Works</Link></li>
            <li><Link className={footerLink} to="/commercial">Commercial Care</Link></li>
            <li><Link className={footerLink} to="/about">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-brand-tealLight font-bold mb-md">Contact Us</h5>
          <ul className="space-y-sm text-inverse-on-surface/75">
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-sm text-brand-tealLight">mail</span> info@cleanskape.africa</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-sm text-brand-tealLight">call</span> +254 700 000 000</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-sm text-brand-tealLight">location_on</span> Riverside Drive, Nairobi</li>
          </ul>
        </div>

        <div>
          <h5 className="text-brand-tealLight font-bold mb-md">Connect</h5>
          <div className="flex gap-md">
            <a className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-teal hover:border-brand-teal transition-colors" href="#" aria-label="Website">
              <span className="material-symbols-outlined text-white">public</span>
            </a>
            <a className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-teal hover:border-brand-teal transition-colors" href="#" aria-label="Community">
              <span className="material-symbols-outlined text-white">groups</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 max-w-7xl mx-auto py-md px-margin-mobile md:px-margin-desktop text-center text-inverse-on-surface/60 font-body-md">
        &copy; {new Date().getFullYear()} Klean Compound Property Care. All rights reserved. East Africa Operations.
      </div>
    </footer>
  );
}
