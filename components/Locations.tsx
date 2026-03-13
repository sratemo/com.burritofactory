import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE_CONFIG, getDisplayHours } from "@/lib/site-config";
import { BUTTON_PRIMARY } from "@/lib/ui";

export function Locations() {
  return (
    <section id="locations" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SITE_CONFIG.sections.locations.eyebrow}
          title={SITE_CONFIG.sections.locations.title}
        />

        <ul className="m-0 mt-8 grid list-none gap-6 p-0 lg:grid-cols-2">
          {SITE_CONFIG.locations.map((location) => (
            <li
              key={location.city}
              className="rounded-[28px] border border-stone-200 bg-stone-50 p-8 shadow-sm"
            >
              <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={location.image.src}
                  alt={location.image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-2xl font-black">{location.city}</div>
                  <address className="mt-2 max-w-sm not-italic text-stone-600">
                    {location.addressLine}
                  </address>
                </div>
                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Get directions to ${SITE_CONFIG.businessName} ${location.city} location (opens in a new tab)`}
                  className={BUTTON_PRIMARY}
                >
                  {SITE_CONFIG.sections.locations.directionsLabel}
                </a>
              </div>
              <ul className="m-0 mt-6 list-none space-y-2 p-0">
                {getDisplayHours(location.id).map((hour) => (
                  <li
                    key={hour}
                    className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-stone-700 shadow-sm"
                  >
                    {hour}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
