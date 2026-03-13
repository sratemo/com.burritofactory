import { BRAND_THEME } from "@/lib/config/brand.config";
import { RESTAURANT_TEMPLATE_CONTENT } from "@/lib/config/restaurant.config";
import type {
  LocationId,
  NavLink,
  SiteConfig,
} from "@/lib/config/types";

export type { NavLink };

const readPublicEnv = (
  value: string | undefined,
  fallback: string
): string => {
  const normalized = value?.trim();
  return normalized && normalized.length > 0 ? normalized : fallback;
};

const PUBLIC_ENV = {
  orderUrl: readPublicEnv(
    process.env.NEXT_PUBLIC_ORDER_URL,
    RESTAURANT_TEMPLATE_CONTENT.orderLink
  ),
  phone: readPublicEnv(
    process.env.NEXT_PUBLIC_PHONE,
    RESTAURANT_TEMPLATE_CONTENT.phoneNumber
  ),
  instagramUrl: readPublicEnv(
    process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    RESTAURANT_TEMPLATE_CONTENT.socialLinks.instagram
  ),
  facebookUrl: readPublicEnv(
    process.env.NEXT_PUBLIC_FACEBOOK_URL,
    RESTAURANT_TEMPLATE_CONTENT.socialLinks.facebook
  ),
  formEndpoint: readPublicEnv(
    process.env.NEXT_PUBLIC_FORM_ENDPOINT,
    "/api/catering"
  ),
};

export const SITE_CONFIG: SiteConfig = {
  ...RESTAURANT_TEMPLATE_CONTENT,
  brandTheme: BRAND_THEME,
  phoneNumber: PUBLIC_ENV.phone,
  orderLink: PUBLIC_ENV.orderUrl,
  formEndpoint: PUBLIC_ENV.formEndpoint,
  socialLinks: {
    instagram: PUBLIC_ENV.instagramUrl,
    facebook: PUBLIC_ENV.facebookUrl,
  },
};

export const getDisplayHours = (locationId: LocationId): string[] =>
  SITE_CONFIG.hours[locationId].map((entry) => entry.display);

export const getStructuredHours = (locationId: LocationId): string[] =>
  SITE_CONFIG.hours[locationId].map((entry) => entry.structured);

export const isExternalUrl = (href: string): boolean =>
  /^https?:\/\//.test(href);

export const getExternalLinkProps = (href: string) =>
  isExternalUrl(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
