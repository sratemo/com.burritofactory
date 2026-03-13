type SectionHeadingProps = {
  eyebrow: string;
  title: string;
};

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <header>
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-primary)]">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-black sm:text-4xl">{title}</h2>
    </header>
  );
}
