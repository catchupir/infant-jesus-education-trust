export function PageHero({
  eyebrow,
  title,
  titleTa,
  intro,
}: {
  eyebrow?: string;
  title: string;
  titleTa?: string;
  intro?: string;
}) {
  return (
    <div className="bg-header text-header-foreground">
      <div className="container-x py-12 sm:py-16">
        {eyebrow && (
          <div className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-saffron">{eyebrow}</div>
        )}
        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight text-header-foreground sm:text-4xl">
          {title}
        </h1>
        {titleTa && <p className="tamil mt-2 max-w-3xl text-lg text-header-muted">{titleTa}</p>}
        {intro && <p className="mt-3 max-w-2xl text-base leading-relaxed text-header-muted">{intro}</p>}
      </div>
    </div>
  );
}
