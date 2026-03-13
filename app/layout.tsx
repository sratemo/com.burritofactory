import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const brandStyleVars = {
  "--brand-primary": SITE_CONFIG.brandTheme.colors.primary,
  "--brand-primary-dark": SITE_CONFIG.brandTheme.colors.primaryDark,
  "--brand-accent": SITE_CONFIG.brandTheme.colors.accent,
  "--brand-accent-dark": SITE_CONFIG.brandTheme.colors.accentDark,
  "--brand-tint-soft": SITE_CONFIG.brandTheme.colors.tintSoft,
  "--brand-focus-ring": SITE_CONFIG.brandTheme.colors.focusRing,
  "--brand-text-on": SITE_CONFIG.brandTheme.colors.textOnBrand,
} as React.CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.seo.layout.defaultTitle,
    template: SITE_CONFIG.seo.layout.titleTemplate,
  },
  description: SITE_CONFIG.seo.layout.description,
  keywords: SITE_CONFIG.seo.layout.keywords,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_CONFIG.businessName,
    title: SITE_CONFIG.seo.layout.openGraphTitle,
    description: SITE_CONFIG.seo.layout.openGraphDescription,
    images: [
      {
        url: SITE_CONFIG.images.brandLogo.src,
        width: 1200,
        height: 1200,
        alt: `${SITE_CONFIG.businessName} logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.layout.twitterTitle,
    description: SITE_CONFIG.seo.layout.twitterDescription,
    images: [SITE_CONFIG.images.brandLogo.src],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased" style={brandStyleVars}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
