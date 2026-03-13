import { SectionHeading } from "@/components/SectionHeading";
import { SITE_CONFIG } from "@/lib/site-config";
import { BUTTON_PRIMARY } from "@/lib/ui";

export function FeaturedMenu() {
  const { highlights, menuCategories, menuLink, sections } = SITE_CONFIG;
  const { highlightsHeading, eyebrow, title, fullMenuCtaLabel } =
    sections.featuredMenu;

  return (
    <section id="menu" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-black sm:text-3xl">{highlightsHeading}</h2>

        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2 xl:grid-cols-3">
          {highlights.map((item) => (
            <li
              key={item.title}
              className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="text-lg font-bold">{item.title}</div>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {item.description}
              </p>
            </li>
          ))}
        </ul>

        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={eyebrow} title={title} />
            <a href={menuLink} className={`${BUTTON_PRIMARY} w-fit`}>
              {fullMenuCtaLabel}
            </a>
          </div>

          <ul className="m-0 mt-8 grid list-none gap-6 p-0 lg:grid-cols-3">
            {menuCategories.map((group) => (
              <li
                key={group.title}
                className="rounded-3xl border border-stone-200 bg-stone-50 p-6"
              >
                <h3 className="text-xl font-black">{group.title}</h3>
                <ul className="m-0 mt-4 list-none space-y-3 p-0">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm"
                    >
                      <span className="font-medium">{item}</span>
                      <span className="text-sm text-stone-500">Popular</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
