import { SITE_CONFIG, isExternalUrl } from "@/lib/site-config";
import { BUTTON_PRIMARY } from "@/lib/ui";

export function Footer() {
  const orderIsExternal = isExternalUrl(SITE_CONFIG.orderLink);

  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <div className="text-lg font-black text-white">
            {SITE_CONFIG.businessName}
          </div>
          <div className="mt-1 text-sm text-stone-400">
            {SITE_CONFIG.sections.footer.description}
          </div>
        </div>
        <nav aria-label="Social and ordering links" className="flex flex-wrap gap-3 text-sm">
          <a
            href={SITE_CONFIG.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Instagram page (opens in a new tab)"
            className="rounded-full border border-stone-700 px-4 py-2 hover:bg-stone-800"
          >
            Instagram
          </a>
          <a
            href={SITE_CONFIG.socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Facebook page (opens in a new tab)"
            className="rounded-full border border-stone-700 px-4 py-2 hover:bg-stone-800"
          >
            Facebook
          </a>
          <a
            href={SITE_CONFIG.orderLink}
            target={orderIsExternal ? "_blank" : undefined}
            rel={orderIsExternal ? "noopener noreferrer" : undefined}
            aria-label={`Order online from ${SITE_CONFIG.businessName}${
              orderIsExternal ? " (opens in a new tab)" : ""
            }`}
            className={BUTTON_PRIMARY}
          >
            {SITE_CONFIG.sections.footer.orderLabel}
          </a>
        </nav>
      </div>
    </footer>
  );
}
