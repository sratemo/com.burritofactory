import Image from "next/image";
import { MobileNav } from "@/components/MobileNav";
import { SITE_CONFIG, getExternalLinkProps, isExternalUrl } from "@/lib/site-config";
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from "@/lib/ui";

export function Header() {
  const phoneHref = `tel:${SITE_CONFIG.phoneNumber.replace(/\s/g, "")}`;
  const orderLinkProps = getExternalLinkProps(SITE_CONFIG.orderLink);
  const orderIsExternal = isExternalUrl(SITE_CONFIG.orderLink);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Image
            src={SITE_CONFIG.images.brandLogo.src}
            alt={SITE_CONFIG.images.brandLogo.alt}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover ring-1 ring-stone-300"
          />
          <div>
            <div className="text-xl font-black tracking-tight sm:text-2xl">
              {SITE_CONFIG.businessName}
            </div>
            <div className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--brand-primary)]">
              {SITE_CONFIG.tagline}
            </div>
          </div>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium md:flex"
        >
          {SITE_CONFIG.navLinks.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-[var(--brand-primary)]">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={phoneHref}
            aria-label={`Call ${SITE_CONFIG.businessName} at ${SITE_CONFIG.phoneNumber}`}
            className={BUTTON_SECONDARY}
          >
            Call {SITE_CONFIG.phoneNumber}
          </a>
          <a
            href={SITE_CONFIG.orderLink}
            {...orderLinkProps}
            aria-label={`Order online from ${SITE_CONFIG.businessName}${
              orderIsExternal ? " (opens in a new tab)" : ""
            }`}
            className={`${BUTTON_PRIMARY} shadow-sm`}
          >
            {SITE_CONFIG.sections.footer.orderLabel}
          </a>
        </div>

        <MobileNav
          navLinks={SITE_CONFIG.navLinks}
          orderLink={SITE_CONFIG.orderLink}
          orderLabel={SITE_CONFIG.sections.footer.orderLabel}
        />
      </div>
    </header>
  );
}
