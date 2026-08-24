export default function TestimonialCard({ quote, name, role }) {
  return (
    <div className="bg-surface-container-lowest p-lg rounded-xl ambient-shadow">
      <p className="font-body-md text-on-surface-variant mb-md italic">&ldquo;{quote}&rdquo;</p>
      <div>
        <p className="font-label-md text-on-surface">{name}</p>
        {role && <p className="text-sm text-on-surface-variant">{role}</p>}
      </div>
    </div>
  );
}
