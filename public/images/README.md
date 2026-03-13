# Image Strategy

Use this folder structure for production images:

- `brand/logo-primary.jpg` (1200x1200)
- `hero/hero-food.jpg` (2400x1600)
- `menu/featured-item-one.jpg` (1200x900)
- `menu/featured-item-two.jpg` (1200x900)
- `menu/featured-item-three.jpg` (1200x900)
- `catering/catering-platter.jpg` (1600x1200)
- `locations/location-one.jpg` (1600x1000)
- `locations/location-two.jpg` (1600x1000)

The app currently points to SVG placeholders with the same intent:

- `hero/hero-food-placeholder.svg`
- `menu/featured-item-*-placeholder.svg`
- `catering/catering-platter-placeholder.svg`
- `locations/location-*-placeholder.svg`

Swap each placeholder path in `lib/config/restaurant.config.ts` with your final JPG/WebP filename when ready.
