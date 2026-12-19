export default function GalleryCard({ image, eyebrow, title, aspect = 'aspect-square' }) {
  return (
    <div className={`group relative ${aspect} rounded-xl overflow-hidden`}>
      <img
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        src={image}
        alt={title}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/30 to-transparent flex flex-col justify-end p-lg">
        {eyebrow && <span className="text-brand-tealLight font-label-md">{eyebrow}</span>}
        <h4 className="font-headline-md text-white">{title}</h4>
      </div>
    </div>
  );
}
