import { SectionHeading } from "@/components/SectionHeading";
import { SITE_CONFIG } from "@/lib/site-config";

export function About() {
  return (
    <section id="about" className="bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow={SITE_CONFIG.sections.about.eyebrow}
            title={SITE_CONFIG.sections.about.title}
          />
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
            {SITE_CONFIG.sections.about.description}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl bg-white p-6 shadow-sm">
              <div className="text-base font-bold">
                {SITE_CONFIG.sections.about.cardOneTitle}
              </div>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {SITE_CONFIG.sections.about.cardOneDescription}
              </p>
            </article>
            <article className="rounded-3xl bg-white p-6 shadow-sm">
              <div className="text-base font-bold">
                {SITE_CONFIG.sections.about.cardTwoTitle}
              </div>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {SITE_CONFIG.sections.about.cardTwoDescription}
              </p>
            </article>
          </div>
        </div>
        <aside className="rounded-[28px] bg-stone-900 p-8 text-white shadow-xl">
          <div className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-tint-soft)]">
            {SITE_CONFIG.sections.about.quickFactsEyebrow}
          </div>
          <ul className="m-0 mt-6 list-none space-y-5 p-0">
            {SITE_CONFIG.sections.about.quickFacts.map((fact) => (
              <li key={fact.title}>
                <div className="text-lg font-bold">{fact.title}</div>
                <div className="mt-1 text-sm text-stone-300">
                  {fact.description}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
