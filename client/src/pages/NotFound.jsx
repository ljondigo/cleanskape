import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="max-w-2xl mx-auto text-center py-xl px-margin-mobile">
      <span className="material-symbols-outlined text-primary text-6xl mb-md">search_off</span>
      <h1 className="font-headline-lg text-headline-lg text-primary mb-sm">Page not found</h1>
      <p className="font-body-lg text-on-surface-variant mb-lg">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link to="/" className="bg-primary text-on-primary px-lg py-md rounded-lg font-label-md hover:opacity-90 transition-all">
        Back to Home
      </Link>
    </section>
  );
}
