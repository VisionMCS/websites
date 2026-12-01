export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
        <h2 data-split="chars">{title}</h2>
      </div>
      {intro && (
        <p className="section-intro" data-reveal>
          {intro}
        </p>
      )}
    </div>
  );
}
