export type LocationId = string;

export type HoursEntry = {
  display: string;
  structured: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
};

export type SiteLocation = {
  id: LocationId;
  city: string;
  streetAddress: string;
  addressLine: string;
  region: string;
  postalCode: string;
  countryCode: string;
  mapsUrl: string;
  image: ImageAsset;
};

export type FeaturedItem = {
  name: string;
  desc: string;
  price: string;
  image: ImageAsset;
};

export type MenuCategory = {
  title: string;
  items: string[];
};

export type HighlightCard = {
  title: string;
  description: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLinks = {
  instagram: string;
  facebook: string;
};

export type BrandTheme = {
  colors: {
    primary: string;
    primaryDark: string;
    accent: string;
    accentDark: string;
    tintSoft: string;
    textOnBrand: string;
    focusRing: string;
  };
};

export type RestaurantTemplateContent = {
  siteUrl: string;
  businessName: string;
  cuisineType: string;
  tagline: string;
  phoneNumber: string;
  orderLink: string;
  menuLink: string;
  cateringEmail: string;
  socialLinks: SocialLinks;
  images: {
    brandLogo: ImageAsset;
    hero: ImageAsset;
    catering: ImageAsset;
  };
  cuisineTypes: string[];
  priceRange: string;
  navLinks: NavLink[];
  highlights: HighlightCard[];
  heroStats: { label: string; value: string }[];
  featuredItems: FeaturedItem[];
  menuCategories: MenuCategory[];
  locations: SiteLocation[];
  hours: Record<LocationId, HoursEntry[]>;
  seo: {
    layout: {
      defaultTitle: string;
      titleTemplate: string;
      description: string;
      keywords: string[];
      openGraphTitle: string;
      openGraphDescription: string;
      twitterTitle: string;
      twitterDescription: string;
    };
    home: {
      title: string;
      description: string;
      keywords: string[];
      openGraphTitle: string;
      openGraphDescription: string;
      twitterTitle: string;
      twitterDescription: string;
    };
  };
  sections: {
    hero: {
      eyebrow: string;
      title: string;
      description: string;
      primaryCtaLabel: string;
      secondaryCtaLabel: string;
      featuredEyebrow: string;
      featuredTitle: string;
      featuredDescription: string;
    };
    featuredMenu: {
      highlightsHeading: string;
      eyebrow: string;
      title: string;
      fullMenuCtaLabel: string;
    };
    about: {
      eyebrow: string;
      title: string;
      description: string;
      cardOneTitle: string;
      cardOneDescription: string;
      cardTwoTitle: string;
      cardTwoDescription: string;
      quickFactsEyebrow: string;
      quickFacts: { title: string; description: string }[];
    };
    catering: {
      eyebrow: string;
      title: string;
      description: string;
      formTitle: string;
      submitLabel: string;
      submitLoadingLabel: string;
      successMessage: string;
      errorMessage: string;
      helperText: string;
    };
    locations: {
      eyebrow: string;
      title: string;
      directionsLabel: string;
    };
    footer: {
      description: string;
      orderLabel: string;
    };
  };
};

export type SiteConfig = RestaurantTemplateContent & {
  formEndpoint: string;
  brandTheme: BrandTheme;
};
