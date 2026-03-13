"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { getExternalLinkProps, isExternalUrl, type NavLink } from "@/lib/site-config";
import { BUTTON_PRIMARY } from "@/lib/ui";

type MobileNavProps = {
  navLinks: NavLink[];
  orderLink: string;
  orderLabel: string;
};

export function MobileNav({ navLinks, orderLink, orderLabel }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuTitleId = useId();
  const menuPanelRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const orderLinkProps = useMemo(() => getExternalLinkProps(orderLink), [orderLink]);
  const orderIsExternal = useMemo(() => isExternalUrl(orderLink), [orderLink]);

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const toggleButton = toggleButtonRef.current;

    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }

      if (event.key !== "Tab") {
        return;
      }

      const panel = menuPanelRef.current;
      if (!panel) {
        return;
      }

      const focusableElements = panel.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
      );

      if (focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      toggleButton?.focus();
    };
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-panel"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={toggleMenu}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-900"
      >
        <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
        {isOpen ? (
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 6h18" />
            <path d="M3 12h18" />
            <path d="M3 18h18" />
          </svg>
        )}
      </button>

      <div
        id="mobile-nav-panel"
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-labelledby={menuTitleId}
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-stone-950/70 transition-opacity ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          ref={menuPanelRef}
          onClick={(event) => event.stopPropagation()}
          className={`mx-4 mt-24 rounded-3xl border border-white/10 bg-stone-950 p-6 text-white shadow-2xl transition-transform duration-200 ${
            isOpen ? "translate-y-0" : "-translate-y-6"
          }`}
        >
          <h2 id={menuTitleId} className="mb-4 text-lg font-bold">
            Mobile menu
          </h2>
          <nav aria-label="Mobile navigation">
            <ul className="m-0 list-none space-y-3 p-0">
              {navLinks.map((item, index) => (
                <li key={item.href}>
                  <a
                    ref={index === 0 ? firstLinkRef : null}
                    href={item.href}
                    onClick={closeMenu}
                    className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base font-semibold text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={orderLink}
                  onClick={closeMenu}
                  {...orderLinkProps}
                  aria-label={`${orderLabel}${orderIsExternal ? " (opens in a new tab)" : ""}`}
                  className={`${BUTTON_PRIMARY} flex w-full text-base`}
                >
                  {orderLabel}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
