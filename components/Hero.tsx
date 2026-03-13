import Image from "next/image";
import { SITE_CONFIG, getExternalLinkProps, isExternalUrl } from "@/lib/site-config";
import { BUTTON_BASE, BUTTON_LIGHT_OUTLINE } from "@/lib/ui";

export function Hero() {
  const orderLinkProps = getExternalLinkProps(SITE_CONFIG.orderLink);
  const orderIsExternal = isExternalUrl(SITE_CONFIG.orderLink);

  return (
    <section className="relative overflow-hidden bg-stone-950 text-white">
      <div className="absolute inset-0">
        <Image
          src={SITE_CONFIG.images.hero.src}
          alt={SITE_CONFIG.images.hero.alt}
          fill
          className="object-cover opacity-25"
          sizes="100vw"
          priority
          quality={70}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-stone-950/95 via-stone-900/85 to-black/90" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <div className="mb-4 inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-tint-soft)]">
            {SITE_CONFIG.sections.hero.eyebrow}
          </div>
          <h1 className="max-w-xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            {SITE_CONFIG.sections.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-stone-200">
            {SITE_CONFIG.sections.hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.orderLink}
              {...orderLinkProps}
              aria-label={`Order online from ${SITE_CONFIG.businessName}${
                orderIsExternal ? " (opens in a new tab)" : ""
              }`}
              className={`${BUTTON_BASE} bg-white text-stone-900 shadow-lg hover:bg-stone-100`}
            >
              {SITE_CONFIG.sections.hero.primaryCtaLabel}
            </a>
            <a
              href="#catering"
              className={BUTTON_LIGHT_OUTLINE}
            >
              {SITE_CONFIG.sections.hero.secondaryCtaLabel}
            </a>
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
            {SITE_CONFIG.heroStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`rounded-2xl bg-white/10 p-4 ${
                  index === 2 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="text-2xl font-black">{stat.value}</div>
                <div className="text-sm text-stone-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:pl-8">
          <div className="rounded-[28px] border border-white/10 bg-white p-4 text-stone-900 shadow-2xl">
            <div className="rounded-[24px] bg-stone-100 p-4">
              <div className="mb-4 rounded-[22px] bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] p-6 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] opacity-90">
                  {SITE_CONFIG.sections.hero.featuredEyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-black">
                  {SITE_CONFIG.sections.hero.featuredTitle}
                </h2>
                <p className="mt-2 max-w-md text-sm text-white/90">
                  {SITE_CONFIG.sections.hero.featuredDescription}
                </p>
              </div>
              <ul className="m-0 grid list-none gap-3 p-0">
                {SITE_CONFIG.featuredItems.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200"
                  >
                    <div className="flex items-start gap-4">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        width={96}
                        height={96}
                        className="h-24 w-24 shrink-0 rounded-xl object-cover"
                        sizes="96px"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-bold">{item.name}</h3>
                        <p className="mt-1 text-sm leading-6 text-stone-600">
                          {item.desc}
                        </p>
                        <div className="mt-3 w-fit rounded-full bg-stone-900 px-3 py-1 text-sm font-bold text-white">
                          {item.price}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
