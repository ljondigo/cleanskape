import { Link } from 'react-router-dom';

export default function FAB() {
  return (
    <Link
      to="/contact"
      aria-label="Book a service"
      className="fixed bottom-margin-mobile right-margin-mobile md:hidden bg-primary text-on-primary w-14 h-14 rounded-full shadow-2xl flex items-center justify-center z-40 active:scale-90 transition-transform"
    >
      <span className="material-symbols-outlined">calendar_today</span>
    </Link>
  );
}
