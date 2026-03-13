import { CateringForm } from "@/components/CateringForm";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-config";

export function CateringCTA() {
  return (
    <section id="catering" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-gradient-to-r from-[var(--brand-primary-dark)] to-[var(--brand-primary)] p-8 text-white shadow-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-3xl border border-white/20">
                <Image
                  src={SITE_CONFIG.images.catering.src}
                  alt={SITE_CONFIG.images.catering.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-tint-soft)]">
                {SITE_CONFIG.sections.catering.eyebrow}
              </div>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                {SITE_CONFIG.sections.catering.title}
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90">
                {SITE_CONFIG.sections.catering.description}
              </p>
            </div>
            <CateringForm />
          </div>
        </div>
      </div>
    </section>
  );
}
