import type { RestaurantTemplateContent } from "@/lib/config/types";

export const RESTAURANT_TEMPLATE_CONTENT: RestaurantTemplateContent = {
  siteUrl: "https://www.theburritofactory.com",
  businessName: "The Burrito Factory",
  cuisineType: "Mexican",
  tagline: "Fresh Mexican Cocina in El Centro and Poway",
  phoneNumber: "+1-760-555-0147",
  orderLink: "https://order.example.com/the-burrito-factory",
  menuLink: "#menu",
  cateringEmail: "catering@theburritofactory.com",
  socialLinks: {
    instagram: "https://www.instagram.com/theburritofactory",
    facebook: "https://www.facebook.com/theburritofactory",
  },

  images: {
    brandLogo: {
      src: "/images/brand/logo-primary.jpg",
      alt: "The Burrito Factory logo",
    },
    hero: {
      src: "/images/hero/hero-food-placeholder.svg",
      alt: "Fresh burritos, tacos, and house salsas on a serving table",
    },
    catering: {
      src: "/images/catering/catering-platter-placeholder.svg",
      alt: "Catering platter with burritos, tacos, and sides",
    },
  },

  cuisineTypes: ["Mexican", "Burritos", "Tacos", "Breakfast Burritos"],
  priceRange: "$$",

  navLinks: [
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Catering", href: "#catering" },
    { label: "Locations", href: "#locations" },
  ],

  highlights: [
    {
      title: "Fresh off the grill",
      description:
        "We prep meats, salsas, and toppings daily, then cook to order so your tacos and burritos arrive hot and flavorful.",
    },
    {
      title: "Pickup without the wait",
      description:
        "Order online in a minute and pick up fast at either location, even during the lunch rush.",
    },
    {
      title: "Breakfast burritos, early",
      description:
        "Beat the morning scramble with filling breakfast burritos made fresh with eggs, potatoes, cheese, and your choice of protein.",
    },
    {
      title: "Party trays made easy",
      description:
        "Feeding a crew? Place a large order or request catering and we will help you set up trays everyone will actually eat.",
    },
    {
      title: "Trusted by local regulars",
      description:
        "Folks in El Centro and Poway come back for friendly service, generous portions, and food that stays consistent.",
    },
    {
      title: "Direct ordering that is simple",
      description:
        "Use our direct online menu for clear pricing, easy customization, and accurate pickup details from your phone.",
    },
  ],

  heroStats: [
    { label: "Locations", value: "2" },
    { label: "Opening Time", value: "7AM" },
    { label: "Pickup Flow", value: "Fast" },
  ],

  featuredItems: [
    {
      name: "California Burrito",
      desc: "Carne asada, fries, cheese, pico de gallo, and crema in a warm flour tortilla.",
      price: "$13.95",
      image: {
        src: "/images/menu/featured-item-one-placeholder.svg",
        alt: "California burrito sliced open with carne asada and fries",
      },
    },
    {
      name: "Breakfast Burrito",
      desc: "Eggs, potatoes, cheese, and your choice of bacon, sausage, or chorizo.",
      price: "$11.50",
      image: {
        src: "/images/menu/featured-item-two-placeholder.svg",
        alt: "Breakfast burrito with eggs, potato, and cheese",
      },
    },
    {
      name: "Street Taco Trio",
      desc: "Three tacos with your choice of meat, onions, cilantro, salsa, and lime.",
      price: "$12.95",
      image: {
        src: "/images/menu/featured-item-three-placeholder.svg",
        alt: "Street taco trio topped with cilantro and onions",
      },
    },
  ],

  menuCategories: [
    {
      title: "Burritos",
      items: ["California Burrito", "Carne Asada Burrito", "Bean & Cheese Burrito"],
    },
    {
      title: "Breakfast",
      items: ["Bacon Breakfast Burrito", "Chorizo Burrito", "Potato Egg & Cheese"],
    },
    {
      title: "Tacos & Plates",
      items: ["Street Taco Trio", "Carne Asada Fries", "Rolled Tacos Plate"],
    },
  ],

  locations: [
    {
      id: "location-one",
      city: "El Centro",
      streetAddress: "130 S Imperial Ave #3458",
      addressLine: "130 S Imperial Ave #3458, El Centro, CA 92243",
      region: "CA",
      postalCode: "92243",
      countryCode: "US",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=130+S+Imperial+Ave+%233458+El+Centro+CA+92243",
      image: {
        src: "/images/locations/location-one-placeholder.svg",
        alt: "The Burrito Factory El Centro storefront",
      },
    },
    {
      id: "location-two",
      city: "Poway",
      streetAddress: "12265 Scripps Poway Pkwy",
      addressLine: "12265 Scripps Poway Pkwy, Poway, CA 92064",
      region: "CA",
      postalCode: "92064",
      countryCode: "US",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=12265+Scripps+Poway+Pkwy+Poway+CA+92064",
      image: {
        src: "/images/locations/location-two-placeholder.svg",
        alt: "The Burrito Factory Poway storefront",
      },
    },
  ],

  hours: {
    "location-one": [
      { display: "Sun-Thu: 7:00 AM - 10:00 PM", structured: "Su-Th 07:00-22:00" },
      { display: "Fri-Sat: 7:00 AM - 12:00 AM", structured: "Fr-Sa 07:00-24:00" },
    ],
    "location-two": [
      { display: "Mon-Sat: 7:00 AM - 9:30 PM", structured: "Mo-Sa 07:00-21:30" },
      { display: "Sun: 8:00 AM - 8:00 PM", structured: "Su 08:00-20:00" },
    ],
  },

  seo: {
    layout: {
      defaultTitle: "The Burrito Factory | Mexican Restaurant in El Centro and Poway",
      titleTemplate: "%s | The Burrito Factory",
      description:
        "Order online from The Burrito Factory for fast pickup in El Centro and Poway. Fresh Mexican food, breakfast burritos, tacos, and catering.",
      keywords: [
        "The Burrito Factory",
        "Mexican restaurant El Centro",
        "Mexican restaurant Poway",
        "breakfast burritos near me",
        "taco catering",
      ],
      openGraphTitle: "The Burrito Factory | Mexican Restaurant in El Centro and Poway",
      openGraphDescription:
        "Fast pickup, direct online ordering, and catering from two San Diego County locations.",
      twitterTitle: "The Burrito Factory | Mexican Restaurant in El Centro and Poway",
      twitterDescription:
        "Order breakfast burritos, tacos, and Mexican favorites for pickup or catering.",
    },
    home: {
      title: "Order Mexican Food Online in El Centro and Poway",
      description:
        "Looking for fresh Mexican food near you? Order online from The Burrito Factory for quick pickup and easy catering requests.",
      keywords: [
        "order burritos online El Centro",
        "order tacos online Poway",
        "Mexican catering El Centro",
        "breakfast burrito Poway",
      ],
      openGraphTitle: "Order Online from The Burrito Factory",
      openGraphDescription:
        "Browse featured menu items, check hours, and order directly online.",
      twitterTitle: "Order Online from The Burrito Factory",
      twitterDescription:
        "Direct online ordering and catering from The Burrito Factory.",
    },
  },

  sections: {
    hero: {
      eyebrow: "Local Mexican food in El Centro and Poway",
      title: "Fresh Burritos, Tacos, and Breakfast Favorites Made to Order.",
      description:
        "Order online for quick pickup at either location. Get the same fresh flavors our regulars love, without the wait.",
      primaryCtaLabel: "Order Pickup Online",
      secondaryCtaLabel: "View Catering",
      featuredEyebrow: "Customer favorites",
      featuredTitle: "Most-ordered menu favorites.",
      featuredDescription:
        "See popular picks with pricing up front and place your order in minutes.",
    },
    featuredMenu: {
      highlightsHeading: "Why locals choose us",
      eyebrow: "Featured menu",
      title: "Popular burritos, tacos, and plates near you.",
      fullMenuCtaLabel: "View Menu",
    },
    about: {
      eyebrow: "About The Burrito Factory",
      title: "A neighborhood Mexican kitchen focused on flavor and speed.",
      description:
        "From breakfast burritos to late dinner pickup, we keep the menu fresh, portions generous, and ordering simple.",
      cardOneTitle: "Fresh ingredients daily",
      cardOneDescription:
        "We prep throughout the day so every order is hot, fresh, and ready fast.",
      cardTwoTitle: "Built for busy schedules",
      cardTwoDescription:
        "Quick pickup, clear hours, and online ordering make weeknight meals easy.",
      quickFactsEyebrow: "Quick facts",
      quickFacts: [
        {
          title: "Two convenient locations",
          description: "Find us in El Centro and Poway with easy online pickup.",
        },
        {
          title: "Open early",
          description: "Breakfast starts at 7:00 AM at our El Centro location.",
        },
        {
          title: "Catering available",
          description: "Party trays and large orders for offices, schools, and events.",
        },
      ],
    },
    catering: {
      eyebrow: "Catering",
      title: "Mexican catering for offices, schools, parties, and events.",
      description:
        "Share your event details and our team will help you plan a fresh, crowd-pleasing menu.",
      formTitle: "Request a Catering Quote",
      submitLabel: "Send Inquiry",
      submitLoadingLabel: "Sending...",
      successMessage: "Thanks. We received your request and will contact you shortly.",
      errorMessage: "Unable to submit right now. Please try again shortly.",
      helperText: "Or email us at",
    },
    locations: {
      eyebrow: "Locations",
      title: "Visit us in El Centro or Poway.",
      directionsLabel: "Get Directions",
    },
    footer: {
      description:
        "Fresh Mexican food with fast pickup, direct online ordering, and catering.",
      orderLabel: "Order Online",
    },
  },
};
